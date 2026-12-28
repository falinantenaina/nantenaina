import Image from "next/image";
import { projects, type Project } from "@/lib/data/projects";
import { sectionIds } from "@/lib/data/site";
import { OtherProjects } from "./other-projects";

function Links({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
      {project.links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={link.kind === "site" ? "btn btn-solid" : "text-link"}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

export function Projects() {
  const [main, second] = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id={sectionIds.projects} aria-labelledby="projets-title" className="py-20 sm:py-28">
      <div className="wrap">
        <h2 id="projets-title" className="h2">
          Ce que j’ai construit
        </h2>

        <article className="mt-12">
          <div className="shot">
            <Image
              src={main.image!}
              alt="Liste d’annonces immobilières sur ITAD Trano, avec les filtres de recherche"
              width={1862}
              height={941}
              sizes="(min-width: 1152px) 1088px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div>
              <h3 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">{main.name}</h3>
              <p className="mt-4 max-w-[62ch] text-lg/[1.6] text-slate">{main.description}</p>
              <p className="mt-3 text-slate">{main.disclaimer}</p>
              <Links project={main} />
            </div>
            <p className="self-start border-t-4 border-navy pt-4">
              <strong className="block text-6xl font-black tracking-[-0.045em]">18 000</strong>
              <span className="mt-1 block text-lg/[1.4]">
                téléchargements environ au cours du premier mois, selon les chiffres communiqués.
              </span>
            </p>
          </div>
        </article>

        <article className="mt-24 grid items-center gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
          <div className="shot">
            <Image
              src={second.image!}
              alt={second.imageAlt!}
              width={1600}
              height={1000}
              sizes="(min-width: 1024px) 620px, 100vw"
              className="h-auto w-full"
            />
          </div>
          <div>
            <h3 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">{second.name}</h3>
            <p className="mt-4 text-lg/[1.6] text-slate">{second.description}</p>
            <p className="mt-3 font-semibold">{second.technologies.join(", ")}</p>
            <Links project={second} />
          </div>
        </article>

        <h3 className="mt-24 text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
          Autres projets
        </h3>
        <OtherProjects projects={others} />
      </div>
    </section>
  );
}
