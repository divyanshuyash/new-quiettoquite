import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light";

const baseClasses =
  "inline-flex min-h-11 items-center justify-center rounded-[4px] px-6 py-3 text-sm font-semibold transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum";

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-plum text-white shadow-soft hover:-translate-y-0.5 hover:bg-aubergine hover:shadow-lift",
  secondary:
    "border border-taupe/70 bg-ivory/70 text-aubergine hover:-translate-y-0.5 hover:border-plum hover:bg-white hover:text-plum",
  ghost: "text-aubergine underline decoration-taupe underline-offset-8 hover:text-plum",
  light: "bg-white/92 text-aubergine shadow-soft hover:-translate-y-0.5 hover:bg-white hover:text-plum hover:shadow-lift"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  onClick
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} onClick={onClick} className={cn(baseClasses, variantClasses[variant], className)}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
}) {
  return (
    <button className={cn(baseClasses, variantClasses[variant], className)} {...props}>
      {children}
    </button>
  );
}
