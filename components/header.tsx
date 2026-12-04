"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { docsLinkProps } from "@/lib/docs-link";
import { Crown } from "./brand";
function useDocsRoute() {
  const pathname = usePathname();
  return pathname === "/docs" || pathname.startsWith("/docs/");
}

export function SkipToContent() {
  const isDocs = useDocsRoute();
  return isDocs ? (
    <form
      action="#main"
      onSubmit={(event) => {
        event.preventDefault();
        document.getElementById("main")?.focus();
      }}
    >
      <button type="submit" className="skip-link" aria-controls="main">
        Skip to content
      </button>
    </form>
  ) : (
    <a className="skip-link" href="#main">Skip to content</a>
  );
}

export function Header() {
  const isDocs = useDocsRoute();
  const linkProps = isDocs ? docsLinkProps : {};
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className={`header-inner ${isDocs ? "header-inner-docs" : "page-width"}`}>
        <Link
          {...linkProps}
          className="brand"
          href="/"
          aria-label="Monarchy home"
          onClick={() => setOpen(false)}
        >
          <Crown />
          <span>monarchy</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            {...linkProps}
            href="/docs/"
            aria-current={isDocs ? "page" : undefined}
          >
            Documentation
          </Link>
          <a {...linkProps} href="https://github.com/tylerhuntington/monarchy">
            GitHub <ArrowUpRight size={13} />
          </a>
        </nav>
        <Link {...linkProps} className="header-cta" href="/docs/quickstart/">
          Get started <span aria-hidden="true">↗</span>
        </Link>
        <button
          className="mobile-menu-button icon-button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <Link {...linkProps} href="/docs/" onClick={() => setOpen(false)}>
            Documentation
          </Link>
          <Link
            {...linkProps}
            href="/docs/quickstart/"
            onClick={() => setOpen(false)}
          >
            Get started
          </Link>
          <a {...linkProps} href="https://github.com/tylerhuntington/monarchy">
            GitHub ↗
          </a>
        </nav>
      )}
    </header>
  );
}
