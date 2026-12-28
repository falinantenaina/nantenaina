import { about, sectionIds } from "@/lib/data/site";

export function About() {
  return (
    <section id={sectionIds.about} aria-labelledby="a-propos-title" className="bg-sky py-20 sm:py-28">
      <div className="wrap">
        <h2 id="a-propos-title" className="max-w-4xl text-4xl/[1.08] font-extrabold tracking-[-0.035em] sm:text-6xl/[1.04]">
          {about.title}
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-20">
          <div className="max-w-[60ch] space-y-5 text-lg/[1.65]">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <blockquote className="self-start border-t-4 border-navy pt-6 text-2xl/[1.35] font-semibold tracking-[-0.01em] sm:text-3xl/[1.3]">
            « {about.quote} »
          </blockquote>
        </div>
      </div>
    </section>
  );
}
