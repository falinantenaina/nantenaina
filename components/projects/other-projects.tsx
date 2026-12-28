"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/data/projects";
import { cn } from "@/lib/utils";

/** Liste de projets : sur grand écran, l’aperçu suit la ligne survolée ou focalisée. */
export function OtherProjects({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-8 grid gap-12 lg:grid-cols-2">
      <ul className="border-t-2 border-navy">
        {projects.map((project, index) => (
          <li key={project.slug} className="border-b border-line">
            <a
              href={project.links[0].href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              className={cn(
                "block py-6 transition-colors lg:px-5",
                active === index && "lg:bg-mist",
              )}
            >
              <span className="shot mb-5 block lg:hidden">
                <Image
                  src={project.image!}
                  alt={project.imageAlt ?? ""}
                  width={1600}
                  height={1000}
                  sizes="100vw"
                  className="h-auto w-full"
                />
              </span>
              <span className="block text-2xl font-bold tracking-[-0.02em] underline-offset-[6px] max-lg:underline">
                {project.name}
              </span>
              <span className="mt-2 block text-slate">{project.description}</span>
              {project.technologies.length > 0 && (
                <span className="mt-2 block text-sm font-semibold">
                  {project.technologies.join(", ")}
                </span>
              )}
              <span className="sr-only">(ouvre le site dans un nouvel onglet)</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block" aria-hidden="true">
        <div className="shot sticky top-24 aspect-16/10">
          <div className="relative size-full">
            {projects.map((project, index) => (
              <Image
                key={project.slug}
                src={project.image!}
                alt=""
                fill
                sizes="540px"
                className={cn(
                  "object-cover transition-opacity duration-200",
                  active === index ? "opacity-100" : "opacity-0",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
