import Image from "next/image";
import { clients, type Client } from "@/data/clients";

function LogoTile({ client, hidden = false }: { client: Client; hidden?: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="logo-tile flex h-20 shrink-0 items-center justify-center rounded-xl border border-line bg-white px-3"
    >
      <Image src={client.logo} alt={hidden ? "" : client.name} width={280} height={71} className="h-14 w-auto max-w-full object-contain" />
    </li>
  );
}

export function ClientMarquee() {
  return (
    <section aria-labelledby="clients-strip-heading" className="border-b border-line bg-canvas py-12">
      <div className="container-page">
        <h2 id="clients-strip-heading" className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Trusted by organizations across industries
        </h2>
      </div>
      <div className="marquee-mask mt-8 overflow-hidden">
        <ul className="marquee flex w-max gap-4">
          {clients.map((client) => (
            <LogoTile key={client.name} client={client} />
          ))}
          {clients.map((client) => (
            <LogoTile key={`${client.name}-copy`} client={client} hidden />
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ClientGrid() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {clients.map((client) => (
        <LogoTile key={client.name} client={client} />
      ))}
    </ul>
  );
}
