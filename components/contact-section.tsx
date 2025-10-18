"use client"

import Link from "next/link"
import { useState, useEffect, use } from "react"
import { motion, useAnimate, useInView } from "framer-motion"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowUpRight } from "lucide-react"

import { Button } from "./ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import type { ButtonStatus } from "./ui/button";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Please enter at least 2 characters." })
    .max(120, { message: "Please use 120 characters or fewer." }),
  company: z
    .string()
    .min(2, { message: "Please enter at least 2 characters." })
    .max(120, { message: "Please use 120 characters or fewer." }),
  email: z.string().email({ message: "Please provide a valid email." }),
  message: z
    .string()
    .min(10, { message: "Message must include at least 10 characters." })
    .max(1000, { message: "Message must be shorter than 1000 characters." }),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function ContactSection() {
	const [scope, animate] = useAnimate();
	const isInView = useInView(scope, { once: true });
	const [buttonStatus, setButtonStatus] = useState<ButtonStatus>("default");
	const [pending, setPending] = useState<boolean>(false);

	useEffect(() => {
		if (isInView) {
			animate(
				scope.current,
				{ opacity: 1, y: 0 },
				{ delay: 0.4, duration: 1.2, ease: "easeOut" }
			);
			animate("#form-child",
				{ opacity: 1, y: 0 },
				{ delay: 0.8, duration: 1, ease: "easeOut" }
			);
		}
	}, [isInView]);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      company: "",
      email: "",
      message: "",
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
		setPending(true);
		setButtonStatus("loading");
		await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network request
		toast.success("Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.");
		console.log(values);
		setButtonStatus("successful");
		setTimeout(() => {
			setButtonStatus("default");
			setPending(false);
			form.reset();
		}, 2000);
  }

  return (
    <section id="contact" className="section">
      {/* Decorative background curves */}
      <div
        className="absolute inset-0 pointer-events-none"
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
          transition={{ delay: 0.8, duration: 1, ease: "linear" }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <h2 className="decorate-text text-4xl leading-tight md:text-5xl lg:text-6xl">
          Готовы поговорить?
          </h2>
          <p className="text-base md:text-lg text-card-foreground font-manrope">
            Оставьте заявку. Наш эксперт свяжется с вами для уточнения деталей и первичного анализа.
          </p>
        </motion.div>
				<motion.div
					ref={scope}
          initial={{ opacity: 0, y: 180 }}
          className="max-w-2xl mx-auto"
        >
        	<Form {...form}>
						<form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
            {/* Name and Company row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="label">Имя</FormLabel>
                    <FormControl>
                      <Input placeholder="Виталий" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel className="label">Компания</FormLabel>
                    <FormControl>
                      <Input placeholder="Газпром" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Email field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="label">Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="yourmail@gmail.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Message textarea */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="space-y-2">
                  <FormLabel className="label">Сообщение</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={6}
                      placeholder="Расскажите нам о своём проекте"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Submit button */}
            <div className="text-center space-y-4">
              <Button
                size="medium"
                className="w-full"
                disabled={pending}
                variant={buttonStatus}
              >
                Отправить
              </Button>
            </div>
          </form>
        </Form>
				<motion.div id="form-child" initial={{ opacity: 0, y: 40 }}>
          <p className="text-sm text-card-foreground text-center pt-5">
            Не любите формы?
          </p>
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
				</motion.div>
      </div>
    </section>
  )
}
