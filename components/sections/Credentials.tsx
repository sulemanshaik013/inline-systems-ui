import Image from "next/image";
import { credentials } from "@/data/clients";

type CredentialsProps = {
  compact?: boolean;
};

export function Credentials({ compact = false }: CredentialsProps) {
  return (
    <ul className="flex flex-wrap gap-4">
      {credentials.map((credential) => (
        <li
          key={credential.name}
          className={`flex items-center gap-4 rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgb(15_23_32/0.04)] ${
            compact ? "p-3 pr-5" : "p-4 pr-6"
          }`}
        >
          <Image
            src={credential.image}
            alt=""
            width={credential.width}
            height={credential.height}
            className={`w-auto rounded-md ${compact ? "h-10" : "h-14"}`}
          />
          <span className={`font-heading font-semibold text-ink ${compact ? "text-sm" : "text-base"}`}>
            {credential.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
