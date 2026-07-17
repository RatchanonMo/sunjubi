import type { ButtonHTMLAttributes } from "react";

export function OptionButton({
  className = "",
  selected = false,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { selected?: boolean }) {
  return (
    <button
      aria-pressed={selected}
      className={`min-h-12 w-full rounded-2xl border-2 px-4 py-3 text-center text-[15px] leading-snug transition-all duration-150 ease-out active:scale-[0.98] ${
        selected
          ? "border-cocoa bg-cocoa/10 text-cocoa"
          : "border-cocoa/25 bg-white text-cocoa hover:border-cocoa hover:bg-cocoa/5"
      } ${className}`}
      {...rest}
    />
  );
}
