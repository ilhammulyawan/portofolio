"use client";

import { useEffect, useState } from "react";
import {
  defaultSiteProfile,
  getProjects,
  getSiteProfile,
  getSkills,
  Project,
  SiteProfile,
  SkillsContent,
} from "@/lib/portfolio";

export default function HomePage() {
  const [profile, setProfile] = useState<SiteProfile>(defaultSiteProfile);
  const [skills, setSkills] = useState<SkillsContent>({ items: [] });
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [siteProfile, skillsData, projectsData] = await Promise.all([
          getSiteProfile(),
          getSkills(),
          getProjects(),
        ]);

        setProfile(siteProfile);
        setSkills(skillsData);
        setProjects(projectsData);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Memuat konten...</p>;
  }

  return (
    <section className="grid w-full gap-10 md:grid-cols-[1.3fr_1fr]">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-widest text-sky-700">Home</p>
        <h1 className="text-4xl font-bold text-slate-900">{profile.name}</h1>
        <p className="text-xl text-slate-700">{profile.headline}</p>
        <p className="max-w-2xl leading-8 text-slate-600">{profile.bio}</p>
      </div>
      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Sorotan</h2>
        <div>
          <p className="mb-2 text-sm text-slate-500">Skill</p>
          <div className="flex flex-wrap gap-2">
            {skills.items.length === 0 && (
              <p className="text-sm text-slate-500">Belum ada data skill.</p>
            )}
            {skills.items.slice(0, 6).map((skill, index) => (
              <span
                key={`${skill.name}-${index}`}
                className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm text-slate-500">Project</p>
          {projects.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada project.</p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-700">
              {projects.slice(0, 3).map((project) => (
                <li key={project.id}>• {project.title}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
