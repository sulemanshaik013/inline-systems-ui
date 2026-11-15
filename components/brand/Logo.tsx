import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  onNavigate?: () => void;
  withTagline?: boolean;
};

export function Logo({ onNavigate, withTagline = false }: LogoProps) {
  return (
    <Link href="/" onClick={onNavigate} className="inline-flex shrink-0 items-center rounded-md" aria-label="Inline Systems home">
      {withTagline ? (
        <Image src="/logos/inline-systems-tagline-light.png" alt="" width={923} height={310} className="h-14 w-auto sm:h-16" />
      ) : (
        <Image src="/logos/inline-systems.png" alt="" width={923} height={310} priority className="h-10 w-auto sm:h-12" />
      )}
    </Link>
  );
}
