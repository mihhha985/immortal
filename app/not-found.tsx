import Link from "next/link"
import NotFoundIcon from "../public/not-found.svg"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"

export default function NotFound() {
  return (
    <main className="relative flex h-screen flex-col items-center gap-10 sm:gap-0 overflow-hidden">
      <Header />

			<div 
				className="absolute inset-0 pointer-events-none"
        style={{background: "radial-gradient(60% 60% at 50% 0%, rgba(255, 255, 255, 0.08) 0%, rgba(8, 8, 8, 0) 70%)"}}
    	/>
			<section className="flex flex-col h-full w-full items-center justify-end sm:justify-center 
				bg-center bg-no-repeat bg-[url('/not-found.svg')] bg-[length:80%] sm:bg-[length:60%] lg:bg-[length:50%]">
				<div className="relative w-full max-w-full sm:max-w-3xl lg:max-w-5xl text-center pt-40 lg:pt-60 
				bg-gradient-to-t from-background from-[50%] sm:from-[40%] to-transparent">
					<div className="space-y-4">
				<h1 className="text-3xl font-semibold sm:text-4xl">Сигнал потерян</h1>
				<p className="text-base text-card-foreground sm:text-lg">Соединение с нужной страницей не установлено.</p>
					</div>

					<div className="mt-10">
				<Link href="/" className="inline-flex btn px-5">
					На главную
				</Link>
					</div>
				</div>
			</section>
      <Footer />
    </main>
  )
}
