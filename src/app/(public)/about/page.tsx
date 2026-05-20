"use client";

import { useEffect, useState } from "react";
import { defaultAbout, getAbout } from "@/lib/portfolio";

export default function AboutPage() {
  const [about, setAbout] = useState(defaultAbout);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setAbout(await getAbout());
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Memuat konten about...</p>;
  }

  return (
    <section className="w-full max-w-4xl space-y-6">
      <p className="text-sm uppercase tracking-widest text-sky-700">About</p>
      <h1 className="text-4xl font-bold text-slate-900">Tentang Saya</h1>
      <p className="whitespace-pre-wrap leading-8 text-slate-600">{about.content}</p>
    </section>
  );
}
