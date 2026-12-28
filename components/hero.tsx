import Image from "next/image";
import { hero, sectionIds, site } from "@/lib/data/site";

export function Hero() {
  return (
    <section
      id={sectionIds.hero}
      aria-labelledby={`${sectionIds.hero}-title`}
      className="relative isolate overflow-hidden bg-sky"
    >
      <div className="wrap flex flex-col pt-6 lg:h-[clamp(36rem,calc(100svh-4rem),48rem)] lg:pt-4">
        <h1
          id={`${sectionIds.hero}-title`}
          className="whitespace-nowrap text-center text-[16.6vw] font-black leading-[0.9] tracking-[-0.06em] lg:text-[min(12.6rem,16vw,28svh)]"
        >
          {site.firstName}
          <span className="sr-only"> Ranaivojaona, {site.role}</span>
        </h1>

        <div className="relative z-10 mt-6 lg:absolute lg:bottom-12 lg:left-[max(2rem,calc(50%-34rem))] lg:mt-0 lg:w-[19rem]">
          <p className="text-lg/[1.5] font-medium sm:text-xl/[1.5]">{hero.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={`#${sectionIds.contact}`} className="btn btn-solid">
              {hero.cta}
            </a>
            <a href={`#${sectionIds.projects}`} className="btn btn-line">
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="hidden text-right text-lg/[1.45] lg:absolute lg:bottom-12 lg:right-[max(2rem,calc(50%-34rem))] lg:block lg:w-52">
          <p>{hero.location}</p>
          <p className="mt-3">{hero.since}</p>
        </div>

        <Image
          src="/images/portrait.webp"
          alt={`Portrait de ${site.fullName}`}
          width={1024}
          height={1370}
          preload
          sizes="(min-width: 1024px) 480px, 90vw"
          className="pointer-events-none mx-auto -mb-px mt-6 h-auto w-[min(100%,25rem)] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[77%] lg:w-auto lg:max-w-none lg:-translate-x-1/2"
        />
      </div>
    </section>
  );
}
