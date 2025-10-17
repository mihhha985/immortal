"use client";
import { LoaderCircle, CircleCheckBig } from "lucide-react";
import { motion } from "framer-motion";

export type ButtonStatus = "default" | "loading" | "successful";

type ButtonProps = {
	size: "small" | "medium" | "large";
	children: React.ReactNode;
	variant?: ButtonStatus;
	disabled?: boolean;
	className?: string;
};

export function Button(
	{variant, size, children, disabled, className}: ButtonProps) {
		
	return (
		<motion.button
			whileTap={{ scale: 0.98 }}
			className={`
				flex items-center justify-center gap-x-1 font-manrope font-semibold rounded-[12px] hover:bg-muted transition-colors duration-300
				${disabled === true
					? "bg-muted border-2 border-muted text-muted-foreground" 
					: "bg-foreground border-2 border-foreground text-background"
				}
				${size === "small" && "py-2 px-6"}
				${size === "medium" && "px-8 py-3"}
				${className}
			`}>
			{variant === "loading" && <LoaderCircle size={18} className="animate-spin"/>}
			{variant === "successful" && <CircleCheckBig size={18} />}
			{children}
		</motion.button>
	);
}