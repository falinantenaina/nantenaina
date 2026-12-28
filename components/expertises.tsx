import { expertises } from "@/lib/data/expertises";
import { sectionIds } from "@/lib/data/site";

export function Expertises() {
  return (
    <section id={sectionIds.expertises} aria-labelledby="services-title" className="bg-mist py-20 sm:py-28">
      <div className="wrap">
        <h2 id="services-title" className="h2">
          Ce que je peux faire pour vous
        </h2>
        <p className="mt-5 max-w-[56ch] text-lg/[1.6] text-slate">
          Un besoin précis, une idée à explorer ou un outil qui ne suit plus ? On part de votre
          réalité, pas d’un catalogue figé de prestations.
        </p>

        <dl className="mt-12 border-t-2 border-navy">
          {expertises.map((item) => (
            <div
              key={item.id}
              className="grid gap-3 border-b border-line py-8 md:grid-cols-2 md:gap-12"
            >
              <dt className="text-2xl font-bold tracking-[-0.02em] sm:text-3xl">{item.title}</dt>
              <dd className="max-w-[56ch] text-lg/[1.6] text-slate">{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
