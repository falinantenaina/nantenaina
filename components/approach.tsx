import { approach, sectionIds } from "@/lib/data/site";

export function Approach() {
  return (
    <section id={sectionIds.approach} aria-labelledby="methode-title" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 id="methode-title" className="h2">
          {approach.title}
        </h2>
        <ol className="mt-14 grid gap-x-6 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4 lg:gap-x-0">
          {approach.steps.map((step, index) => (
            <li
              key={step.title}
              className="relative border-l-2 border-navy pb-10 pl-7 last:pb-0 sm:border-l-0 sm:border-t-2 sm:pb-0 sm:pl-0 sm:pr-6 sm:pt-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[1.1rem] top-0 grid size-9 place-items-center rounded-full bg-navy font-bold text-white sm:-top-[1.2rem] sm:left-0"
              >
                {index + 1}
              </span>
              <h3 className="text-xl/[1.3] font-bold">{step.title}</h3>
              <p className="mt-3 text-slate">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
