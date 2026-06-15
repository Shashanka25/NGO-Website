"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Volunteer", href: "/volunteer" },
    { name: "Dashboard", href: "/dashboard" },
  ];

  return (
    <nav className="bg-surface/90 backdrop-blur-md border-b border-outline-variant full-width top-0 sticky z-50 transition-all duration-300">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center h-20">
        <Link className="text-headline-md font-headline-lg text-primary tracking-tight" href="/">
          CompassionGlobal
        </Link>
        <div className="hidden md:flex space-x-gutter items-center">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.name}
                href={link.href}
                className={`relative pb-1 text-label-md font-label-md transition-colors duration-300 ${
                  isActive ? "text-primary font-bold" : "text-on-surface-variant hover:text-primary"
                } group`}
              >
                {link.name}
                <span className={`absolute left-0 bottom-0 w-full h-[2px] bg-primary transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}></span>
              </Link>
            )
          })}
        </div>
        <button className="bg-primary text-on-primary px-6 py-3 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors shadow-ambient hidden md:block">
          Donate Now
        </button>
        <button className="md:hidden text-on-surface">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </nav>
  );
}
