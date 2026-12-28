"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Presse-papiers indisponible : l’adresse reste cliquable et sélectionnable.
    }
  }

  return (
    <div className="mt-8">
      <a href={`mailto:${email}`} className="break-all text-2xl font-bold text-sky underline-offset-[6px] hover:underline sm:text-3xl">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="mt-4 block min-h-11 rounded-full border-2 border-white/40 px-5 text-sm font-semibold hover:border-white"
      >
        <span aria-live="polite">{copied ? "Adresse copiée" : "Copier l’adresse"}</span>
      </button>
    </div>
  );
}
