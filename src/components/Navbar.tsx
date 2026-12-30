"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { name: "Home", href: "/" },
  { name: "Volunteer", href: "/volunteer" },
  { name: "Dashboard", href: "/dashboard" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="bg-surface/90 backdrop-blur-md border-b border-outline-variant w-full top-0 sticky z-50 transition-all duration-300">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center h-20">
        <Link className="text-headline-md font-headline-lg text-primary tracking-tight" href="/" onClick={close}>
          CompassionGlobal
        </Link>
        <div className="hidden md:flex space-x-gutter items-center">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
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
        <Link href="/#donate" className="bg-primary text-on-primary px-6 py-3 rounded-full text-label-md font-label-md hover:bg-on-primary-fixed-variant transition-colors shadow-ambient hidden md:block">
          Donate Now
        </Link>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="md:hidden text-on-surface p-2 -mr-2 cursor-pointer"
        >
          <span className="material-symbols-outlined block" aria-hidden="true">{open ? "close" : "menu"}</span>
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="md:hidden bg-surface border-t border-outline-variant px-margin-mobile pb-6">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={close}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`block py-4 border-b border-outline-variant/50 text-label-md font-label-md ${
                pathname === link.href ? "text-primary" : "text-on-surface-variant"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/#donate" onClick={close} className="block mt-6 bg-primary text-on-primary text-center px-6 py-4 rounded-full text-label-md font-label-md">
            Donate Now
          </Link>
        </div>
      )}
    </nav>
  );
}
