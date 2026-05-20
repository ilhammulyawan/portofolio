import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { getFirebaseDb, getFirebaseStorage } from "@/lib/firebase";

export type SiteProfile = {
  name: string;
  headline: string;
  bio: string;
  photoUrl: string;
};

export type AboutContent = {
  content: string;
};

export type Skill = {
  name: string;
  level?: string;
};

export type SkillsContent = {
  items: Skill[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string;
  demoUrl: string;
  githubUrl: string;
  thumbnailUrl: string;
};

export type ContactContent = {
  email: string;
  phone: string;
  location: string;
  socialLinks: {
    github: string;
    linkedin: string;
    instagram: string;
    website: string;
  };
};

const CONTENT_COLLECTION = "portfolioContent";
const PROJECTS_COLLECTION = "projects";

export const defaultSiteProfile: SiteProfile = {
  name: "Nama Kamu",
  headline: "Frontend Developer",
  bio: "Tulis bio singkat kamu di admin panel.",
  photoUrl: "",
};

export const defaultAbout: AboutContent = {
  content: "Ceritakan perjalanan, pengalaman, dan nilai yang kamu bawa.",
};

export const defaultSkills: SkillsContent = {
  items: [],
};

export const defaultContact: ContactContent = {
  email: "",
  phone: "",
  location: "",
  socialLinks: {
    github: "",
    linkedin: "",
    instagram: "",
    website: "",
  },
};

async function readContentDoc<T>(docId: string, fallback: T): Promise<T> {
  const db = getFirebaseDb();
  const snapshot = await getDoc(doc(db, CONTENT_COLLECTION, docId));

  if (!snapshot.exists()) {
    return fallback;
  }

  return { ...fallback, ...(snapshot.data() as Partial<T>) };
}

export function getSiteProfile() {
  return readContentDoc<SiteProfile>("siteProfile", defaultSiteProfile);
}

export function getAbout() {
  return readContentDoc<AboutContent>("about", defaultAbout);
}

export function getSkills() {
  return readContentDoc<SkillsContent>("skills", defaultSkills);
}

export function getContact() {
  return readContentDoc<ContactContent>("contact", defaultContact);
}

export async function getProjects() {
  const db = getFirebaseDb();
  const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));

  return snapshot.docs.map((item) => ({
    id: item.id,
    title: item.data().title ?? "",
    description: item.data().description ?? "",
    techStack: item.data().techStack ?? "",
    demoUrl: item.data().demoUrl ?? "",
    githubUrl: item.data().githubUrl ?? "",
    thumbnailUrl: item.data().thumbnailUrl ?? "",
  })) as Project[];
}

export async function saveSiteProfile(data: SiteProfile) {
  const db = getFirebaseDb();
  await setDoc(doc(db, CONTENT_COLLECTION, "siteProfile"), data, { merge: true });
}

export async function saveAbout(data: AboutContent) {
  const db = getFirebaseDb();
  await setDoc(doc(db, CONTENT_COLLECTION, "about"), data, { merge: true });
}

export async function saveSkills(data: SkillsContent) {
  const db = getFirebaseDb();
  await setDoc(doc(db, CONTENT_COLLECTION, "skills"), data, { merge: true });
}

export async function saveContact(data: ContactContent) {
  const db = getFirebaseDb();
  await setDoc(doc(db, CONTENT_COLLECTION, "contact"), data, { merge: true });
}

export async function createProject(data: Omit<Project, "id">) {
  const db = getFirebaseDb();
  await addDoc(collection(db, PROJECTS_COLLECTION), data);
}

export async function updateProject(id: string, data: Omit<Project, "id">) {
  const db = getFirebaseDb();
  await setDoc(doc(db, PROJECTS_COLLECTION, id), data, { merge: true });
}

export async function removeProject(id: string) {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
}

export async function uploadImage(file: File, folder: "profiles" | "projects") {
  const storage = getFirebaseStorage();
  const extension = file.name.split(".").pop() || "jpg";
  const filename = `${Date.now()}-${crypto.randomUUID()}.${extension}`;
  const storageRef = ref(storage, `${folder}/${filename}`);

  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}
