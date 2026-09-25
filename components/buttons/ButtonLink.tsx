import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "text" | "dark" | "light";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-strong text-white hover:bg-brand-dark shadow-[0_10px_24px_-10px_rgb(194_70_21/0.6)] px-6 py-3.5",
  secondary: "border border-ink/15 bg-canvas text-ink hover:border-brand hover:text-brand-strong px-6 py-3.5",
  dark: "bg-ink text-white hover:bg-[#26303c] px-6 py-3.5",
  light: "bg-white text-ink hover:bg-brand-soft px-6 py-3.5 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)]",
  text: "text-brand-strong hover:text-brand-dark",
};

export function ButtonLink({ href, children, variant = "primary", className = "", external }: ButtonLinkProps) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full text-[0.95rem] font-semibold transition-colors duration-300 ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      />
    </>
  );

  if (external) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
