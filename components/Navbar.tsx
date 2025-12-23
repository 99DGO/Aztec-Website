'use client';
import Link from "next/link";
import { useState } from "react";
const links = [
  { href: "/events", label: "Events" },
  { href: "/research", label: "Research" },
  { href: "/member", label: "Member Area" },
  { href: "/about", label: "About Us" },
  { href: "/join", label: "Join Us" },
];
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold">Aztec Consulting</Link>
        <nav className="hidden md:flex gap-6">
          {links.map(l => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <button className="md:hidden btn" onClick={()=>setOpen(o=>!o)} aria-label="Toggle menu">☰</button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200">
          <div className="container py-4 flex flex-col gap-3">
            {links.map(l => <Link onClick={()=>setOpen(false)} key={l.href} href={l.href}>{l.label}</Link>)}
          </div>
        </div>
      )}
    </header>
  );
}
