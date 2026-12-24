"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { GitHubStarLink } from "./GitHubStarLink";
import { Logo } from "./Logo";
import { GITHUB_URL } from "../../config/candleflow";

const navItems = [
  { href: "/cliplayground", label: "CLI Playground" },
  { href: "/architecture", label: "Architecture" },
  { href: "/docs", label: "Docs" },
];

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setMenuOpen(false);
  const isActive = (href: string) => pathname === href;

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="header-brand" aria-label="CandleFlow home" onClick={closeMenu}><Logo /></Link>
        <nav className="header-links" id="main-navigation" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "is-active" : undefined}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub</a>
        </nav>
        <div className="header-actions">
          <GitHubStarLink />
          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="mobile-menu-panel">
          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={isActive(item.href) ? "is-active" : undefined}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>GitHub</a>
          </nav>
        </div>
      )}
    </header>
  );
}