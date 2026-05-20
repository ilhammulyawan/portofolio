"use client";

import { useEffect, useState } from "react";
import { defaultContact, getContact } from "@/lib/portfolio";

const socialLabels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  website: "Website",
} as const;

export default function ContactPage() {
  const [contact, setContact] = useState(defaultContact);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setContact(await getContact());
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Memuat kontak...</p>;
  }

  return (
    <section className="w-full max-w-3xl space-y-6">
      <p className="text-sm uppercase tracking-widest text-sky-700">Contact</p>
      <h1 className="text-4xl font-bold text-slate-900">Hubungi Saya</h1>
      <div className="space-y-2 text-slate-700">
        <p>Email: {contact.email || "-"}</p>
        <p>Phone: {contact.phone || "-"}</p>
        <p>Location: {contact.location || "-"}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {Object.entries(contact.socialLinks)
          .filter(([, url]) => url)
          .map(([key, url]) => (
            <a
              key={key}
              href={url}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm text-sky-700"
            >
              {socialLabels[key as keyof typeof socialLabels]}
            </a>
          ))}
        {Object.values(contact.socialLinks).every((url) => !url) && (
          <p className="text-slate-500">Belum ada social link.</p>
        )}
      </div>
    </section>
  );
}
