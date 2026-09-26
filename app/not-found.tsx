import { ButtonLink } from "@/components/buttons/ButtonLink";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden pt-[72px]">
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />
      <div className="container-page relative text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="text-display mt-6">Route not found.</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          The page you are looking for has moved or does not exist.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
      </div>
    </section>
  );
}
