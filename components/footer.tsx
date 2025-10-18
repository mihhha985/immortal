"use client"
import { useRef, useEffect } from "react"
import Link from "next/link"
import { FaWhatsapp, FaVk  } from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import VanillaTilt from 'vanilla-tilt';

const bgGradients = {
	default: `linear-gradient(180deg, rgba(11, 11, 11, 0.00) 0%, #151515 100%)`,
	telegram: `linear-gradient(180deg, rgba(21, 21, 21, 0.00) 0%, rgb(0%, 53%, 80%, 0.2) 100%)`,
	whatsapp: `linear-gradient(180deg, rgba(31, 31, 31, 0.00) 0%, rgb(15%, 83%, 40%, 0.1) 100%)`,
	vk: `linear-gradient(180deg, rgba(31, 31, 31, 0.00) 0%, rgb(36%, 50%, 73%, 0.2) 100%)`,
};
export function Footer() {
	const footerRef = useRef<HTMLElement>(null);
  useEffect(() => {
		let tiltElements = document.querySelectorAll('.tilt') as NodeListOf<HTMLElement>;
    VanillaTilt.init(tiltElements, {
      max: 25,
      speed: 400,
      glare: true,
      "max-glare": 0.1,
    });
  }, []);

	const changeFooterBg = (event: React.MouseEvent<HTMLAnchorElement>) => {
		const ariaLabel = event.currentTarget.getAttribute("aria-label");
		if (footerRef.current) {
			footerRef.current.style.background = bgGradients[ariaLabel as keyof typeof bgGradients];
		}
	};

	const resetFooterBg = () => {
		if (footerRef.current) {
			footerRef.current.style.background = bgGradients.default;
		}
	}
  return (
    <footer
			ref={footerRef}
      className="w-full pb-6 sm:pb-12"
      style={{background: bgGradients.default} as React.CSSProperties}
    >
      <div className="layout">
        {/* Top section with logo and social icons */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          {/* Logo */}
          <Link href="#home" className="flex items-center gap-2 group">
            <span className="text-2xl font-light">Imm</span>
            <div className="w-6 h-8 border-2 border-white rounded-sm" />
            <span className="text-2xl font-light">rtal</span>
          </Link>

          {/* Social media icons */}
          <div className="flex items-center gap-4">
            <Link
              href="https://t.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-(--clr) rounded-lg transition-colors transform-3d tilt"
              aria-label="telegram"
							style={{"--clr": "#0088cc"} as React.CSSProperties}
							onMouseEnter={e => changeFooterBg(e)}
							onMouseLeave={resetFooterBg}
            > 
             <FaTelegramPlane size={24} />
            </Link>
            <Link
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-(--clr) rounded-lg transition-colors transform-3d tilt"
              aria-label="whatsapp"
							style={{"--clr": "#25D366"} as React.CSSProperties}
							onMouseEnter={e => changeFooterBg(e)}
							onMouseLeave={resetFooterBg}
            >
              <FaWhatsapp size={24} />
            </Link>
            <Link
              href="https://vk.com/immortalai"
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-(--clr) rounded-lg transition-colors transform-3d tilt"
              aria-label="vk"
							style={{"--clr": "#5B7FBA"} as React.CSSProperties}
							onMouseEnter={e => changeFooterBg(e)}
							onMouseLeave={resetFooterBg}
            >
              <FaVk size={24} />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-muted-foreground mb-8" />

        {/* Bottom section with copyright and links */}
        <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>©2025 Imm0rtal. Все права защищены.</p>
          <Link href="/requisites" className="hover:text-card-foreground transition-colors">
            {"[Реквизиты]"}
          </Link>
        </div>
      </div>
    </footer>
  )
}
