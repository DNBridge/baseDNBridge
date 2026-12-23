import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { RateLimiterMemory } from 'rate-limiter-flexible'
import { prisma } from '@/lib/prisma'
import { sendLeadNotificationEmail, sendConfirmationEmailToLead } from '@/lib/email'
import { companyConfig } from '@/config/company'

// Margen para esperar el email cuando falla la base de datos
export const maxDuration = 45

// Schema de validación
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  projectType: z.string().min(3),
  message: z.string().min(10),
  budget: z.string().optional(),
  privacyAccepted: z.literal(true),
  website: z.string().max(0).optional(), // Honeypot
})

// Rate limiter: máximo 5 requests por IP cada 15 minutos
const rateLimiter = new RateLimiterMemory({
  points: 5, // Número de requests
  duration: 900, // Por 15 minutos
})

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    return forwarded.split(',')[0].trim()
  }
  const realIP = request.headers.get('x-real-ip')
  if (realIP) {
    return realIP
  }
  return 'unknown'
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const clientIP = getClientIP(request)
    try {
      await rateLimiter.consume(clientIP)
    } catch {
      return NextResponse.json(
        { message: 'Demasiadas solicitudes. Por favor intentá más tarde.' },
        { status: 429 }
      )
    }

    const body = await request.json()

    // Validar datos
    const validatedData = contactSchema.parse(body)

    // Verificar honeypot (si está lleno, es un bot)
    if (validatedData.website && validatedData.website.length > 0) {
      return NextResponse.json({ message: 'Spam detectado' }, { status: 400 })
    }

    // Guardar lead en base de datos
    let lead
    try {
      lead = await prisma.lead.create({
        data: {
          name: validatedData.name,
          email: validatedData.email,
          phone: validatedData.phone || null,
          company: validatedData.company || null,
          projectType: validatedData.projectType,
          message: validatedData.message,
          budget: validatedData.budget || null,
          source: 'landing-page',
          status: 'new',
        },
      })
    } catch (dbError) {
      console.error('Error al guardar lead en BD:', dbError)
      // Si falla la BD pero tenemos los datos, continuamos con el email
      // para no perder el lead
      lead = null
    }

    const emailData = {
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone,
      company: validatedData.company,
      projectType: validatedData.projectType,
      message: validatedData.message,
      budget: validatedData.budget,
    }

    // Devuelve true solo si el email al equipo salió de verdad
    const notifyTeam = async (): Promise<boolean> => {
      try {
        const result = await sendLeadNotificationEmail(emailData)
        return Boolean(result)
      } catch (error) {
        console.error('[CONTACT API] Error al enviar email de notificación:', error)
        return false
      }
    }

    const confirmToLead = async (): Promise<void> => {
      try {
        await sendConfirmationEmailToLead(emailData)
      } catch (error) {
        console.error('[CONTACT API] Error al enviar email de confirmación:', error)
      }
    }

    if (lead) {
      // El lead ya está guardado: esperamos los emails 3 segundos como máximo
      await Promise.race([
        Promise.all([notifyTeam(), confirmToLead()]),
        new Promise((resolve) => setTimeout(resolve, 3000)),
      ])
    } else {
      // Sin base de datos, el email al equipo es la única copia del lead:
      // hay que esperar el resultado y avisar al visitante si tampoco salió.
      const notified = await notifyTeam()

      if (!notified) {
        console.error('[CONTACT API] Lead perdido: fallaron la base de datos y el email')
        return NextResponse.json(
          {
            message: `No pudimos recibir tu mensaje. Por favor escribinos a ${companyConfig.email}.`,
          },
          { status: 503 }
        )
      }

      await confirmToLead()
    }

    return NextResponse.json(
      {
        message: '¡Gracias por contactarnos! Te respondemos pronto.',
        success: true,
        leadId: lead?.id,
      },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { message: 'Datos inválidos', errors: error.errors },
        { status: 400 }
      )
    }

    console.error('Error en API de contacto:', error)
    return NextResponse.json(
      { message: 'Error al procesar la solicitud. Por favor intentá más tarde.' },
      { status: 500 }
    )
  }
}

