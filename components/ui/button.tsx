import Link from "next/link";
import { type Ref } from "react";
import { ArrowRight, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  icon?: "arrow" | "play" | "none";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
  buttonRef?: Ref<HTMLButtonElement>;
};

export function Button({
  href,
  children,
  variant = "primary",
  icon = "arrow",
  className,
  type = "button",
  disabled = false,
  ariaLabel,
  onClick,
  buttonRef
}: ButtonProps) {
  const Icon = icon === "play" ? PlayCircle : ArrowRight;
  const buttonClassName = cn(
    "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-4 focus:ring-blue-200",
    variant === "primary" &&
      "bg-brand-blue text-white shadow-glow hover:-translate-y-0.5 hover:bg-blue-700",
    variant === "secondary" &&
      "border border-slate-200 bg-white/80 text-slate-900 shadow-sm hover:-translate-y-0.5 hover:border-blue-200 hover:text-brand-blue",
    variant === "ghost" && "text-slate-700 hover:text-brand-blue",
    disabled && "pointer-events-none cursor-not-allowed opacity-60 hover:translate-y-0",
    className
  );
  const content = (
    <>
      <span>{children}</span>
      {icon !== "none" ? (
        <Icon aria-hidden="true" className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} aria-label={ariaLabel} className={buttonClassName}>
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      className={buttonClassName}
    >
      {content}
    </button>
  );
}
