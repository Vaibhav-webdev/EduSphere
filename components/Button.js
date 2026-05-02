import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

const variantClasses = {
  primary: "btn-primary",
  outline: "btn-outline",
  yellow: "btn-yellow",
  ghost: "inline-flex items-center gap-2 px-4 py-2.5 text-brand-purple font-semibold hover:bg-brand-purple-bg rounded-full transition-all duration-300",
};

const sizeClasses = {
  sm: "text-sm py-2 px-4",
  md: "text-sm py-3 px-6",
  lg: "text-base py-4 px-8",
};

export default function Button({
  href,
  onClick,
  variant = "primary",
  size = "md",
  children,
  showArrow = false,
  className = "",
  type = "button",
}) {
  const classes = `${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {showArrow && <ArrowRight className="w-4 h-4" />}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
      {showArrow && <ArrowRight className="w-4 h-4" />}
    </button>
  );
}