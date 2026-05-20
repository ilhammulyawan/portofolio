import Link from "next/link";
import type { ReactNode } from "react";

const menu = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
  { href: "/admin/login", label: "Admin" },
];

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4">
          <p className="text-lg font-semibold text-slate-900">Portofolio</p>
          <ul className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
            {menu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 px-5 py-10">{children}</main>
      <footer className="border-t border-slate-200 px-5 py-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Portofolio
      </footer>
    </>
  );
}
