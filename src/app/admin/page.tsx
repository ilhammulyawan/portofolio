"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { getFirebaseAuth } from "@/lib/firebase";
import {
  ContactContent,
  createProject,
  defaultAbout,
  defaultContact,
  defaultSiteProfile,
  getAbout,
  getContact,
  getProjects,
  getSiteProfile,
  getSkills,
  Project,
  removeProject,
  saveAbout,
  saveContact,
  saveSiteProfile,
  saveSkills,
  SiteProfile,
  SkillsContent,
  updateProject,
  uploadImage,
} from "@/lib/portfolio";

const emptyProject: Project = {
  id: "",
  title: "",
  description: "",
  techStack: "",
  demoUrl: "",
  githubUrl: "",
  thumbnailUrl: "",
};

export default function AdminDashboardPage() {
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loadingData, setLoadingData] = useState(true);

  const [profile, setProfile] = useState<SiteProfile>(defaultSiteProfile);
  const [about, setAbout] = useState(defaultAbout);
  const [skills, setSkills] = useState<SkillsContent>({ items: [] });
  const [contact, setContact] = useState<ContactContent>(defaultContact);
  const [projects, setProjects] = useState<Project[]>([]);

  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [projectImage, setProjectImage] = useState<File | null>(null);
  const [editingProject, setEditingProject] = useState<Project>(emptyProject);

  const [message, setMessage] = useState("");

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/admin/login");
        return;
      }

      setCheckingAuth(false);

      try {
        const [profileData, aboutData, skillsData, contactData, projectData] = await Promise.all([
          getSiteProfile(),
          getAbout(),
          getSkills(),
          getContact(),
          getProjects(),
        ]);

        setProfile(profileData);
        setAbout(aboutData);
        setSkills(skillsData);
        setContact(contactData);
        setProjects(projectData);
      } finally {
        setLoadingData(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  function setSuccess(text: string) {
    setMessage(text);
    setTimeout(() => setMessage(""), 2500);
  }

  function setFailed(text: string) {
    setMessage(text);
  }

  async function refreshProjects() {
    setProjects(await getProjects());
  }

  async function handleSaveProfile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!profile.name || !profile.headline) {
      setFailed("Nama dan headline wajib diisi.");
      return;
    }

    try {
      const photoUrl = profileImage ? await uploadImage(profileImage, "profiles") : profile.photoUrl;
      await saveSiteProfile({ ...profile, photoUrl });
      setProfile((current) => ({ ...current, photoUrl }));
      setProfileImage(null);
      setSuccess("Profil berhasil disimpan.");
    } catch {
      setFailed("Gagal menyimpan profil.");
    }
  }

  async function handleSaveAbout(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!about.content.trim()) {
      setFailed("Konten about tidak boleh kosong.");
      return;
    }

    try {
      await saveAbout(about);
      setSuccess("About berhasil disimpan.");
    } catch {
      setFailed("Gagal menyimpan about.");
    }
  }

  async function handleSaveSkills(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanedSkills = skills.items.filter((item) => item.name.trim());

    try {
      await saveSkills({ items: cleanedSkills });
      setSkills({ items: cleanedSkills });
      setSuccess("Skills berhasil disimpan.");
    } catch {
      setFailed("Gagal menyimpan skills.");
    }
  }

  async function handleSaveContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!contact.email.trim()) {
      setFailed("Email kontak wajib diisi.");
      return;
    }

    try {
      await saveContact(contact);
      setSuccess("Contact berhasil disimpan.");
    } catch {
      setFailed("Gagal menyimpan contact.");
    }
  }

  async function handleSaveProject(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingProject.title.trim() || !editingProject.description.trim()) {
      setFailed("Judul dan deskripsi project wajib diisi.");
      return;
    }

    try {
      const thumbnailUrl = projectImage
        ? await uploadImage(projectImage, "projects")
        : editingProject.thumbnailUrl;

      const payload = {
        title: editingProject.title,
        description: editingProject.description,
        techStack: editingProject.techStack,
        demoUrl: editingProject.demoUrl,
        githubUrl: editingProject.githubUrl,
        thumbnailUrl,
      };

      if (editingProject.id) {
        await updateProject(editingProject.id, payload);
        setSuccess("Project berhasil diperbarui.");
      } else {
        await createProject(payload);
        setSuccess("Project berhasil ditambahkan.");
      }

      setEditingProject(emptyProject);
      setProjectImage(null);
      await refreshProjects();
    } catch {
      setFailed("Gagal menyimpan project.");
    }
  }

  async function handleDeleteProject(id: string) {
    const confirmed = window.confirm("Hapus project ini?");
    if (!confirmed) {
      return;
    }

    try {
      await removeProject(id);
      await refreshProjects();
      setSuccess("Project berhasil dihapus.");
    } catch {
      setFailed("Gagal menghapus project.");
    }
  }

  async function handleLogout() {
    const auth = getFirebaseAuth();
    await signOut(auth);
    router.replace("/admin/login");
  }

  if (checkingAuth || loadingData) {
    return <main className="mx-auto w-full max-w-5xl px-5 py-10 text-slate-600">Memuat admin panel...</main>;
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-5 py-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-slate-900">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700"
        >
          Logout
        </button>
      </header>

      {message && <p className="rounded-md bg-sky-50 px-4 py-2 text-sm text-sky-700">{message}</p>}

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Profil Dasar</h2>
        <form onSubmit={handleSaveProfile} className="grid gap-3">
          <input
            value={profile.name}
            onChange={(event) => setProfile({ ...profile, name: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Nama"
          />
          <input
            value={profile.headline}
            onChange={(event) => setProfile({ ...profile, headline: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Headline"
          />
          <textarea
            value={profile.bio}
            onChange={(event) => setProfile({ ...profile, bio: event.target.value })}
            className="min-h-28 rounded-md border border-slate-300 px-3 py-2"
            placeholder="Bio"
          />
          <input
            value={profile.photoUrl}
            onChange={(event) => setProfile({ ...profile, photoUrl: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="URL foto (opsional)"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setProfileImage(event.target.files?.[0] ?? null)}
            className="text-sm"
          />
          <button className="w-fit rounded-md bg-slate-900 px-4 py-2 text-white">Simpan Profil</button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">About</h2>
        <form onSubmit={handleSaveAbout} className="grid gap-3">
          <textarea
            value={about.content}
            onChange={(event) => setAbout({ content: event.target.value })}
            className="min-h-40 rounded-md border border-slate-300 px-3 py-2"
            placeholder="Konten about"
          />
          <button className="w-fit rounded-md bg-slate-900 px-4 py-2 text-white">Simpan About</button>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Skills</h2>
        <form onSubmit={handleSaveSkills} className="space-y-3">
          {skills.items.map((skill, index) => (
            <div key={`skill-${index}`} className="grid gap-2 sm:grid-cols-[1fr_200px_auto]">
              <input
                value={skill.name}
                onChange={(event) => {
                  const nextItems = [...skills.items];
                  nextItems[index] = { ...nextItems[index], name: event.target.value };
                  setSkills({ items: nextItems });
                }}
                className="rounded-md border border-slate-300 px-3 py-2"
                placeholder="Skill"
              />
              <input
                value={skill.level ?? ""}
                onChange={(event) => {
                  const nextItems = [...skills.items];
                  nextItems[index] = { ...nextItems[index], level: event.target.value };
                  setSkills({ items: nextItems });
                }}
                className="rounded-md border border-slate-300 px-3 py-2"
                placeholder="Level (opsional)"
              />
              <button
                type="button"
                onClick={() =>
                  setSkills({ items: skills.items.filter((_, currentIndex) => currentIndex !== index) })
                }
                className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-rose-600"
              >
                Hapus
              </button>
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSkills({ items: [...skills.items, { name: "", level: "" }] })}
              className="rounded-md border border-slate-300 px-4 py-2"
            >
              Tambah Skill
            </button>
            <button className="rounded-md bg-slate-900 px-4 py-2 text-white">Simpan Skills</button>
          </div>
        </form>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Projects</h2>
        <form onSubmit={handleSaveProject} className="grid gap-3 rounded-xl border border-slate-200 p-4">
          <input
            value={editingProject.title}
            onChange={(event) => setEditingProject({ ...editingProject, title: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Judul"
          />
          <textarea
            value={editingProject.description}
            onChange={(event) =>
              setEditingProject({ ...editingProject, description: event.target.value })
            }
            className="min-h-24 rounded-md border border-slate-300 px-3 py-2"
            placeholder="Deskripsi"
          />
          <input
            value={editingProject.techStack}
            onChange={(event) => setEditingProject({ ...editingProject, techStack: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Tech stack (pisah koma)"
          />
          <input
            value={editingProject.demoUrl}
            onChange={(event) => setEditingProject({ ...editingProject, demoUrl: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Link demo"
          />
          <input
            value={editingProject.githubUrl}
            onChange={(event) => setEditingProject({ ...editingProject, githubUrl: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Link GitHub"
          />
          <input
            value={editingProject.thumbnailUrl}
            onChange={(event) =>
              setEditingProject({ ...editingProject, thumbnailUrl: event.target.value })
            }
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="URL thumbnail (opsional)"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(event) => setProjectImage(event.target.files?.[0] ?? null)}
            className="text-sm"
          />
          <div className="flex gap-2">
            <button className="rounded-md bg-slate-900 px-4 py-2 text-white">
              {editingProject.id ? "Update Project" : "Tambah Project"}
            </button>
            {editingProject.id && (
              <button
                type="button"
                onClick={() => {
                  setEditingProject(emptyProject);
                  setProjectImage(null);
                }}
                className="rounded-md border border-slate-300 px-4 py-2"
              >
                Batal Edit
              </button>
            )}
          </div>
        </form>

        <div className="mt-5 grid gap-3">
          {projects.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada project.</p>
          ) : (
            projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 p-4"
              >
                <div className="space-y-1">
                  <p className="font-medium text-slate-900">{project.title}</p>
                  <p className="text-sm text-slate-600">{project.description}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingProject(project)}
                    className="rounded-md border border-slate-300 px-3 py-2 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProject(project.id)}
                    className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-600"
                  >
                    Hapus
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Contact</h2>
        <form onSubmit={handleSaveContact} className="grid gap-3 sm:grid-cols-2">
          <input
            value={contact.email}
            onChange={(event) => setContact({ ...contact, email: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Email"
          />
          <input
            value={contact.phone}
            onChange={(event) => setContact({ ...contact, phone: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Phone"
          />
          <input
            value={contact.location}
            onChange={(event) => setContact({ ...contact, location: event.target.value })}
            className="rounded-md border border-slate-300 px-3 py-2 sm:col-span-2"
            placeholder="Location"
          />
          <input
            value={contact.socialLinks.github}
            onChange={(event) =>
              setContact({
                ...contact,
                socialLinks: { ...contact.socialLinks, github: event.target.value },
              })
            }
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="GitHub URL"
          />
          <input
            value={contact.socialLinks.linkedin}
            onChange={(event) =>
              setContact({
                ...contact,
                socialLinks: { ...contact.socialLinks, linkedin: event.target.value },
              })
            }
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="LinkedIn URL"
          />
          <input
            value={contact.socialLinks.instagram}
            onChange={(event) =>
              setContact({
                ...contact,
                socialLinks: { ...contact.socialLinks, instagram: event.target.value },
              })
            }
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Instagram URL"
          />
          <input
            value={contact.socialLinks.website}
            onChange={(event) =>
              setContact({
                ...contact,
                socialLinks: { ...contact.socialLinks, website: event.target.value },
              })
            }
            className="rounded-md border border-slate-300 px-3 py-2"
            placeholder="Website URL"
          />
          <button className="w-fit rounded-md bg-slate-900 px-4 py-2 text-white sm:col-span-2">
            Simpan Contact
          </button>
        </form>
      </section>
    </main>
  );
}
