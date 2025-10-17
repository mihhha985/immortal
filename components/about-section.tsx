"use client"
import { useEffect } from "react"
import Shape1 from "../public/shape1.svg"
import Shape2 from "../public/shape2.svg"
import Shape3 from "../public/shape3.svg"
import Shape4 from "../public/shape4.svg"
import { motion, useAnimate, useInView } from "framer-motion"

export function AboutSection() {
	const [scope, animate] = useAnimate()
	const isInView = useInView(scope, { once: true })
	useEffect(() => {
		if (isInView) {
    	animate("p", { scale: 1, opacity: 1, y: 0 }, { duration: 2, ease: "easeInOut" })
			animate("#hiddenBox", { y: "100%" }, { duration: 1.5, ease: "easeInOut", delay: 0.5 })

			// Анимация цвета всех span
      const spans = scope.current.querySelectorAll("p span")
      spans.forEach((span: HTMLSpanElement, index: number) => {
        animate(
          span,
          { color: "#ffffff" },
          {
            duration: 0.3,
            delay: 1.5 + index * 0.3, // после появления текста + последовательная задержка
            ease: "easeInOut",
          }
        )
      })
		}
  }, [isInView])

  return (
    <section id="about" className="section">
      <div className="layout">
        {/* Main content with geometric shapes */}
        <div className="relative z-10">

        	<div className="relative min-h-[600px] lg:min-h-[700px] flex items-start sm:items-center justify-center px-4 z-0">
            <div
						 	ref={scope}
							className="text-center max-w-4xl">
              <motion.p 
								initial={{ scale: 1.2, opacity: 0, y: 20 }}
								className="text-muted-foreground text-3xl md:text-4xl lg:text-5xl leading-10 sm:leading-16 tracking-tight">
                <span>Помогаем</span> <span>клиентам</span> <span>анализировать</span> <span>свои</span> <span>процессы,</span> <span>выявлять</span> <span>точки</span> <span>роста</span> <span>и</span>
                <span> внедрять</span> <span>кастомные</span> <span>AI-решения,</span> <span>которые</span> <span>повышают</span> <span>эффективность,</span> <span>снижают</span> <span>риски</span> 
								<span> и</span> <span>исключают</span> <span>влияние</span> <span>человеческого</span> <span>фактора.</span>
              </motion.p>
							<div id="hiddenBox" className="bg-background absolute inset-0 z-10"></div>
            </div>
          </div>

          <div className="absolute -bottom-10 -left-5 md:left-0 md:bottom-0 md:top-0 md:right-0 z-50 flex items-center gap-5">
            {/* Top Left Card */}
            <div className="static md:absolute top-0 left-0 lg:left-[5%] z-20">
              <div className="about-box">
                <Shape1 />
              </div>
            </div>

            {/* Top Right Card */}
            <div className="static md:absolute top-0 right-0 lg:right-[5%] z-20">
              <div className="about-box">
                <Shape2 />
              </div>
            </div>

            {/* Bottom Left Card */}
            <div className="static md:absolute bottom-0 left-0 lg:left-[5%] z-20">
              <div className="about-box">
                <Shape3 />
              </div>
            </div>

            {/* Bottom Right Card */}
            <div className="static md:absolute bottom-0 right-0 lg:right-[5%] z-20">
              <div className="about-box">
                 <Shape4 />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
