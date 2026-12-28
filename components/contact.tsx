import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmail } from "@/components/contact/copy-email";
import { contact, sectionIds } from "@/lib/data/site";

export function Contact() {
  return (
    <section id={sectionIds.contact} aria-labelledby="contact-title" className="bg-navy py-20 text-white sm:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <h2 id="contact-title" className="h2">
            Parlons de votre projet
          </h2>
          <p className="mt-6 text-lg/[1.6] text-white/80">
            Un premier échange pour cadrer votre besoin, sans engagement. C’est moi qui lis et qui
            réponds, sous 24 heures.
          </p>
          <CopyEmail email={contact.email} />
          <p className="mt-8 flex gap-8">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-link hover:text-sky">
              LinkedIn
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="text-link hover:text-sky">
              GitHub
            </a>
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
