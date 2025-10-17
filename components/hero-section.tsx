"use client"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
	const scrollToAbout = () => {
		const aboutSection = document.getElementById("about")
		if (aboutSection) {
			aboutSection.scrollIntoView({ behavior: "smooth" })
		}
	}

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Spotlight Effect */}
      <div
      	className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("/hero-bg.svg")`,
					backgroundSize: "cover",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
        }}
      />

      {/* Content */}
      <motion.div 
				initial={{ opacity: 0, scale: 1.2, y: 24 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="relative z-10 max-w-5xl mx-auto text-center space-y-6 lg:space-y-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-12 sm:leading-16 lg:leading-20 decorate-text">
          Ваш бизнес в новой
          <br />
          sиcте(V)ме к##рдин@т
        </h1>

        <p className="text-card-foreground text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
          Анализируем процессы, находим точки роста и внедряем AI-решения,
          <br className="hidden sm:block" />
          которые исключают ошибки и повышают результативность.
        </p>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
				initial={{ opacity: 0 }}
      	animate={{ opacity: 1 }}
      	transition={{ duration: 0.6, ease: "easeOut", delay: 1.2 }}
				className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button onClick={scrollToAbout}
					className="flex flex-col items-center gap-2">
          <div className="w-6 h-10 border-2 border-card-foreground rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-1.5 bg-card-foreground rounded-full animate-pulse" />
          </div>
          <ChevronDown className="w-5 h-5 text-card-foreground" />
        </button>
      </motion.div>
    </section>
  )
}