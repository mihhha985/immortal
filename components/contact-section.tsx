"use client"
import { useState } from "react"
import Link from "next/link"
import {ArrowUpRight} from "lucide-react"
import { Button } from "./ui/button"
import { motion } from "framer-motion"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Form submitted:", formData)

    // Reset form
    setFormData({
      name: "",
      company: "",
      email: "",
      message: "",
    })
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="section">
      {/* Decorative background curves */}
      <div className="absolute inset-0 pointer-events-none" 
				style={{
					backgroundImage: `url("/contact.svg")`,
					backgroundSize: "contain",
					backgroundPosition: "center",
					backgroundRepeat: "no-repeat",
				}}
			></div>

      <div className="layout relative z-10">
        <motion.div
					initial={{ opacity: 0, y: -80 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5, duration: 1.2, ease: "linear" }}
					viewport={{ once: true }} 
					className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="decorate-text text-4xl leading-tight md:text-5xl lg:text-6xl">Готовы поговорить?</h2>
          <p className="text-base md:text-lg text-card-foreground font-manrope">
            Оставьте заявку. Наш эксперт свяжется с вами для уточнения деталей и первичного анализа.
          </p>
        </motion.div>

        <motion.form 
					initial={{ opacity: 0, y: 180 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5, duration: 1.4, ease: "linear" }}
					viewport={{ once: true }} 
					onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
          {/* Name and Company row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="label">
                Имя
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Виталий"
                required
                className="input"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="company" className="label">
                Компания
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Газпром"
                required
                className="input"
							/>
            </div>
          </div>

          {/* Email field */}
          <div className="space-y-2">
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="yourmail@gmail.com"
              required
              className="input"
            />
          </div>

          {/* Message textarea */}
          <div className="space-y-2">
            <label htmlFor="message" className="label">
              Сообщение
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Расскажите нам о своём проекте"
              required
              rows={6}
              className="input resize-none"
						></textarea>
          </div>

          {/* Submit button */}
          <div className="text-center space-y-4">
            <Button
							size="medium" 
							className="w-full">
							Отправить
						</Button>
          </div>
        </motion.form>
				<motion.div 
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ delay: 1.2, duration: 0.6, ease: "linear" }}
					viewport={{ once: true }}>
					<p className="text-sm text-card-foreground text-center pt-5">Не любите формы?</p>
					<div className="w-fit flex items-center justify-center gap-8 mt-5 mx-auto">
						<Link href="/privacy-policy">
						<span>hello@immortal.com</span>
						<ArrowUpRight className="w-4 h-4 inline-block ml-1" />
					</Link>
					<Link href="/privacy-policy">
						<span>telegram</span>
						<ArrowUpRight className="w-4 h-4 inline-block ml-1" />
					</Link>
					</div>
				</motion.div>
      </div>
    </section>
  )
}
