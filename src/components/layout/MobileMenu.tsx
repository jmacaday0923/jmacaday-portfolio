"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import type { NavLink } from "@/data/site";

type MobileMenuProps = { links: NavLink[]; cta?: NavLink };

export function MobileMenu({ links, cta }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    close();
    toggleRef.current?.focus();
  }

  return (
    <div className="md:hidden" onKeyDown={handleKeyDown}>
      <Button
        ref={toggleRef}
        variant="secondary"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? "Close" : "Menu"}
      </Button>
      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-8 top-full mt-3 rounded-card border border-line-card bg-raised p-6"
      >
        <ul className="divide-y divide-line-card">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={close}
                className="block py-3.5 font-display text-xl font-medium"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        {cta && (
          <Button href={cta.href} onClick={close} className="mt-6 w-full">
            {cta.label}
          </Button>
        )}
      </nav>
    </div>
  );
}
