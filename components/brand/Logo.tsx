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
        <Image src="/logos/inline-systems-tagline.png" alt="" width={560} height={107} className="h-11 w-auto" />
      ) : (
        <Image src="/logos/inline-systems.png" alt="" width={560} height={92} priority className="h-8 w-auto sm:h-10" />
      )}
    </Link>
  );
}
