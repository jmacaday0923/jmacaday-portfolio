import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "dark";

type ButtonProps = { variant?: ButtonVariant } & (
  | ({ href: string } & Omit<ComponentProps<typeof Link>, "href">)
  | ({ href?: undefined } & ComponentProps<"button">)
);

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-[28px] py-[11px] text-[16px] leading-[22px] font-medium whitespace-nowrap transition-colors duration-200";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-canvas hover:bg-accent-hover aria-disabled:cursor-progress aria-disabled:bg-accent-hover",
  // An inset ring keeps the 1px outline from adding to the 44px height.
  secondary:
    "text-fg ring-1 ring-line-strong ring-inset hover:ring-fg forced-colors:border",
  dark: "bg-canvas text-fg hover:bg-raised focus-visible:outline-canvas",
};

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], className);

  if (props.href !== undefined) {
    return <Link className={classes} {...props} />;
  }

  return <button type="button" className={classes} {...props} />;
}
