import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";

type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  action?: ReactNode;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = "left",
  as: Heading = "h2",
  action,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal
      className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${centered ? "items-center text-center lg:flex-col lg:items-center" : ""}`}
    >
      <div className={`max-w-3xl ${centered ? "mx-auto" : ""}`}>
        <p className="eyebrow">{eyebrow}</p>
        <Heading id={id} className={`${Heading === "h1" ? "text-display" : "text-h2"} mt-5`}>{title}</Heading>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted ">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
