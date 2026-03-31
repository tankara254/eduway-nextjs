import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-edu-primary rounded-full flex items-center justify-center text-edu-dark font-bold text-xl">
              E
            </div>
            <span className="font-heading font-bold text-xl text-edu-dark">
              EduWay
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-edu-gray hover:text-edu-dark transition">Features</Link>
            <Link href="#impact" className="text-edu-gray hover:text-edu-dark transition">Impact</Link>
            <Link href="#get-started" className="text-edu-gray hover:text-edu-dark transition">Get Started</Link>
          </nav>

          <button
            className="md:hidden text-edu-dark"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col items-center gap-6 text-edu-dark">
              <Link href="#features" onClick={() => setOpen(false)}>Features</Link>
              <Link href="#impact" onClick={() => setOpen(false)}>Impact</Link>
              <Link href="#get-started" onClick={() => setOpen(false)}>Get Started</Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}