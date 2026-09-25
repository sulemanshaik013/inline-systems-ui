import Image from "next/image";
import type { PartnerCategory } from "@/data/partners";
import { Reveal } from "@/components/animations/Reveal";

type PartnerGridProps = {
  categories: PartnerCategory[];
  showDescriptions?: boolean;
};

export function PartnerGrid({ categories, showDescriptions = false }: PartnerGridProps) {
  return (
    <div className="divide-y divide-ink/10">
      {categories.map((category, index) => (
        <Reveal
          key={category.name}
          delay={index * 50}
          className={`tone-${category.tone} grid gap-5 py-7 first:pt-0 last:pb-0 md:grid-cols-12 md:gap-8`}
        >
          <div className="md:col-span-3">
            <h3 className="flex items-center gap-2.5 font-heading text-base font-semibold text-ink">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]" />
              {category.name}
            </h3>
            {showDescriptions && <p className="mt-2 text-sm leading-relaxed text-muted">{category.description}</p>}
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:col-span-9 lg:grid-cols-4 xl:grid-cols-6">
            {category.partners.map((partner) => (
              <li
                key={partner.name}
                className="logo-tile group flex h-20 items-center justify-center overflow-hidden rounded-xl border border-ink/10 bg-white px-2 text-center transition-all duration-400 ease-out-soft hover:scale-[1.03] hover:border-[rgb(var(--tone)/0.5)] hover:shadow-[0_10px_30px_-12px_rgb(var(--tone)/0.45)]"
              >
                {partner.logo ? (
                  <Image src={partner.logo} alt={partner.name} width={400} height={141} className="h-full w-auto max-w-full object-contain" />
                ) : (
                  <span className="font-heading text-[0.95rem] font-semibold tracking-[-0.01em] text-ink/65 transition-colors duration-400 group-hover:text-ink">
                    {partner.name}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
