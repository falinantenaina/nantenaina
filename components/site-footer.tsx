import { contact, site } from "@/lib/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/15 bg-navy text-white/70">
      <div className="wrap flex flex-col gap-2 py-8 text-sm sm:flex-row sm:justify-between">
        <p>© 2026 {site.fullName}</p>
        <p>
          {site.role}, Antananarivo.{" "}
          <a href={`mailto:${contact.email}`} className="underline underline-offset-4 hover:text-white">
            M’écrire
          </a>
        </p>
      </div>
    </footer>
  );
}
