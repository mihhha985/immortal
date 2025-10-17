import type { Metadata } from 'next'
import { Inter, Manrope, Geist_Mono } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import './globals.css'

export const metadata: Metadata = {
  title: 'IMMORTAL - AI Generated Art',
  description: 'Create stunning AI-generated art with IMMORTAL. Transform your ideas into masterpieces effortlessly.',
  generator: 'v0.app',
}

const inter = Inter({ 
	subsets: ['cyrillic', 'latin'],
	weight: ['400', '500', '600', '700'], 
	variable: '--font-inter' 
});

const manrope = Manrope({ 
	subsets: ['cyrillic', 'latin'],
	weight: ['200', '300', '400', '500', '600', '700', '800'], 
	variable: '--font-manrope' 
});

const geistMono = Geist_Mono({
  variable: "--font-logo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className='scroll-smooth'>
      <body className={`${inter.variable} ${manrope.variable} ${geistMono.variable} antialiased`}>
        {children}
				<Toaster />
      </body>
    </html>
  )
}
