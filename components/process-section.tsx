"use client"

import { useState, useEffect, useRef, type TouchEvent } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Net from "../public/net.svg"

const slides = [
  {
    number: "01",
    title: "Анализ микроста",
    description: "Изучаем текущие процессы и выявляем точки роста.",
  },
  {
    number: "02",
    title: "Техническое задание",
    description: "Формируем чёткий план и предложения по реализации.",
  },
  {
    number: "03",
    title: "Презентация",
    description: "Показываем концепт и POC, обсуждаем направление.",
  },
  {
    number: "04",
    title: "Разработка",
    description: "Создаём решение с учётом всех требований и стандартов.",
  },
  {
    number: "05",
    title: "Тестирование",
    description: "Проверяем работоспособность и оптимизируем производительность.",
  },
  {
    number: "06",
    title: "Внедрение",
    description: "Интегрируем решение в вашу инфраструктуру.",
  },
  {
    number: "07",
    title: "Поддержка",
    description: "Обеспечиваем стабильную работу и развитие системы.",
  },
]

const SWIPE_THRESHOLD = 50

export function ProcessSection() {
  const [currentIndex, setCurrentIndex] = useState(1)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const getSlidePosition = (index: number) => {
    const diff = index - currentIndex
    if (diff === 0) return "center"
    if (diff === 1 || diff === -(slides.length - 1)) return "right"
    if (diff === -1 || diff === slides.length - 1) return "left"
    return "hidden"
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
    touchEndX.current = null
  }

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      touchStartX.current = null
      touchEndX.current = null
      return
    }

    const delta = touchStartX.current - touchEndX.current

    if (delta > SWIPE_THRESHOLD) {
      nextSlide()
    } else if (delta < -SWIPE_THRESHOLD) {
      prevSlide()
    }

    touchStartX.current = null
    touchEndX.current = null
  }

  const handleTouchCancel = () => {
    touchStartX.current = null
    touchEndX.current = null
  }

  return (
    <section id="process" className="section">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="mb-4 text-sm text-card-foreground">[Как мы работаем]</p>
          <h2 className="decorate-text text-4xl leading-tight md:text-5xl lg:text-6xl">
            Пошаговая
            <br />
            система работы
          </h2>
        </div>

        <div className="relative">
          <div
            className="relative h-[500px] flex items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchCancel}
          >
            {slides.map((slide, index) => {
              const position = getSlidePosition(index)

              return (
                <div
                  key={index}
                  className={`overflow-hidden absolute transition-all duration-700 ease-out ${
                    position === "center"
                      ? "z-30 scale-100 opacity-100 translate-x-0"
                      : position === "left"
                        ? "z-20 scale-75 opacity-40 -translate-x-[450px] blur-sm"
                        : position === "right"
                          ? "z-20 scale-75 opacity-40 translate-x-[450px] blur-sm"
                          : "z-0 scale-50 opacity-0"
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                >
                  <div
                    className={`relative z-10 w-[320px] sm:w-[540px] h-[450px] rounded-3xl p-12 flex flex-col justify-between transition-all duration-700 ${
                      position === "center"
                        ? "bg-card border border-muted-foreground"
                        : "bg-card/50 border border-muted-foreground/30"
                    }`}
                    style={{
                      backgroundImage: `url("/net.svg")`,
                      backgroundSize: "contain",
                      backgroundPosition: "bottom right",
                      backgroundRepeat: "no-repeat",
                    }}
                  >
                    <div className="text-8xl font-light">{slide.number}</div>
                    <div>
                      <h3 className="text-2xl font-medium mb-3">{slide.title}</h3>
                      <p
                        className={`text-base leading-relaxed ${position === "center" ? "text-card-foreground" : "text-card-foreground/50"}`}
                      >
                        {slide.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-card/10 border border-muted-foreground shadow-lg items-center justify-center hover:bg-card transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6 text-text-primary" />
          </button>
          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-card/10 border border-muted-foreground shadow-lg items-center justify-center hover:bg-card transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6 text-text-primary" />
          </button>

          <div className="flex justify-center gap-2 mt-12">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-foreground w-8" : "bg-foreground/10 hover:bg-foreground/20"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
