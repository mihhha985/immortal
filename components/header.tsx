'use client'

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "./ui/button"

export function Header() {
  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/#home" className="flex items-center gap-1 font-medium text-lg lg:text-xl">
            <span>Imm</span>
            <span className="inline-flex items-center justify-center w-5 h-7 border-2 border-white">
              <span className="sr-only">o</span>
            </span>
            <span>rtal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-logo">
              <Link href="/#about">
                {"[\u041f\u0440\u043e \u043d\u0430\u0441]"}
              </Link>
              <Link href="/#services">
                {"[\u0423\u0441\u043b\u0443\u0433\u0438]"}
              </Link>
              <Link href="/#process">
                {"[\u041f\u0440\u043e\u0446\u0435\u0441\u0441]"}
              </Link>
            </nav>

            {/* CTA Button */}
            <Link href="/#contact">
              <Button size="small">Связаться</Button>
            </Link>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
