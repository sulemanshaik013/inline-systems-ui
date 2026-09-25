import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";

type RevealProps = HTMLAttributes<HTMLElement> & {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
};

export function Reveal({ children, delay = 0, as: Tag = "div", style, ...rest }: RevealProps) {
  const revealStyle = delay ? ({ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties) : style;
  return (
    <Tag data-reveal="" style={revealStyle} {...rest}>
      {children}
    </Tag>
  );
}
