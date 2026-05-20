"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getProjects, Project } from "@/lib/portfolio";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setProjects(await getProjects());
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Memuat data project...</p>;
  }

  return (
    <section className="w-full space-y-6">
      <p className="text-sm uppercase tracking-widest text-sky-700">Projects</p>
      <h1 className="text-4xl font-bold text-slate-900">Project Saya</h1>
      {projects.length === 0 ? (
        <p className="text-slate-500">Belum ada project yang ditambahkan.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              {project.thumbnailUrl ? (
                <Image
                  src={project.thumbnailUrl}
                  alt={project.title}
                  width={640}
                  height={320}
                  unoptimized
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div className="flex h-44 items-center justify-center bg-slate-100 text-slate-400">
                  No image
                </div>
              )}
              <div className="space-y-3 p-4">
                <h2 className="text-lg font-semibold text-slate-900">{project.title}</h2>
                <p className="line-clamp-3 text-sm text-slate-600">{project.description}</p>
                <p className="text-sm text-slate-500">Tech: {project.techStack || "-"}</p>
                <div className="flex flex-wrap gap-2 text-sm text-sky-700">
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer" className="underline">
                      Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noreferrer" className="underline">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
