"use client";

import { useEffect, useState } from "react";
import { getSkills, SkillsContent } from "@/lib/portfolio";

export default function SkillsPage() {
  const [skills, setSkills] = useState<SkillsContent>({ items: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setSkills(await getSkills());
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Memuat data skill...</p>;
  }

  return (
    <section className="w-full max-w-4xl space-y-6">
      <p className="text-sm uppercase tracking-widest text-sky-700">Skills</p>
      <h1 className="text-4xl font-bold text-slate-900">Skill Utama</h1>
      {skills.items.length === 0 ? (
        <p className="text-slate-500">Belum ada skill yang ditambahkan.</p>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {skills.items.map((skill, index) => (
            <li key={`${skill.name}-${index}`} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="font-medium text-slate-900">{skill.name}</p>
              {skill.level && <p className="text-sm text-slate-500">Level: {skill.level}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
