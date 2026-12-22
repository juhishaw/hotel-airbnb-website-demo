import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "quiet";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-110 px-6",
  secondary: "border border-border-strong text-text hover:border-text px-6",
  quiet: "text-text underline decoration-border-strong underline-offset-4 hover:decoration-text",
};

export const buttonClass = (variant: Variant = "primary", className?: string) =>
  cn(
    "inline-flex min-h-target items-center justify-center gap-2 rounded-control py-2.5 text-center font-semibold",
    "transition-[filter,border-color,text-decoration-color] duration-200",
    variants[variant],
    className,
  );

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
