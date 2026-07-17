import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const base =
  "min-h-12 w-full rounded-full px-6 py-3 text-base font-semibold transition-transform duration-150 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-cocoa text-cream hover:bg-cocoa-soft",
  secondary: "bg-transparent text-cocoa border-2 border-cocoa hover:bg-cocoa/5",
};

export function Button({ variant = "primary", className = "", ...rest }: Props) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...rest} />;
}
