'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { ProductSlide } from '@/config/content'

const AUTOPLAY_MS = 5000

interface ProductCarouselProps {
  slides: ProductSlide[]
  productName: string
  note?: string
}

export default function ProductCarousel({ slides, productName, note }: ProductCarouselProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({
      left: index * track.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  // Avanza solo, salvo que el visitante haya pedido menos movimiento
  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.4,
    })
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !visible || hovered) return
    const timer = setTimeout(() => goTo((active + 1) % slides.length), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [active, playing, visible, hovered, slides.length])

  // Al cambiar el ancho, la captura activa tiene que seguir centrada
  useEffect(() => {
    const handleResize = () => {
      const track = trackRef.current
      if (track) track.scrollTo({ left: active * track.clientWidth, behavior: 'auto' })
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [active])

  const handleScroll = () => {
    const track = trackRef.current
    if (!track || track.clientWidth === 0) return
    const index = Math.round(track.scrollLeft / track.clientWidth)
    setActive(Math.min(Math.max(index, 0), slides.length - 1))
  }

  const selectSlide = (index: number) => {
    setPlaying(false)
    goTo(index)
  }

  return (
    <div
      ref={rootRef}
      role="group"
      aria-roledescription="carrusel"
      aria-label={`Capturas de ${productName}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="grid grid-cols-2 md:flex md:justify-center gap-2 mb-5">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => selectSlide(index)}
            aria-current={active === index}
            className={`px-3 md:px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-300 ${
              active === index
                ? 'bg-primary-blue text-white'
                : 'bg-white text-primary-dark hover:bg-color-3'
            }`}
          >
            {slide.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl md:rounded-2xl overflow-hidden bg-primary-dark shadow-2xl shadow-primary-dark/25">
        <div className="flex items-center gap-1.5 px-4 h-8 md:h-10" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
        </div>
        <div
          ref={trackRef}
          onScroll={handleScroll}
          onPointerDown={() => setPlaying(false)}
          className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              className="relative shrink-0 w-full snap-center aspect-[4/5] md:aspect-[16/10]"
              aria-hidden={active !== index}
            >
              {slide.mobileSrc && (
                <Image
                  src={slide.mobileSrc}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  quality={90}
                  className="object-cover object-top md:hidden"
                />
              )}
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 768px) 1140px, 620px"
                quality={90}
                className={`object-cover ${slide.mobileSrc ? 'hidden md:block' : ''}`}
                style={{ objectPosition: slide.mobilePosition }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-start md:items-center justify-between gap-4">
        <div>
          <p className="text-sm md:text-base text-dark-gray min-h-[3.75rem] md:min-h-0">
            {slides[active].caption}
          </p>
          {note && <p className="mt-1 text-xs text-dark-gray">{note}</p>}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="shrink-0 text-sm font-semibold text-primary-blue hover:underline"
        >
          {playing ? 'Pausar' : 'Reproducir'}
        </button>
      </div>
    </div>
  )
}
