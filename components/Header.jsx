"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buildingMenu, productMenu, site } from "@/data/site";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false); // the whole menu, on phones
  const [openDropdown, setOpenDropdown] = useState(null); // "Buildings", "Products" or null
  const header = useRef(null);
  const pathname = usePathname();

  function closeAll() {
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  // Close the menus when the visitor clicks elsewhere or presses Escape.
  useEffect(() => {
    const onClick = (event) => {
      if (!header.current.contains(event.target)) closeAll();
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeAll();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // A plain function that returns a link, marked when it is the page you are on.
  const navLink = (href, label) => (
    <Link
      key={href}
      href={href}
      onClick={closeAll}
      aria-current={pathname.replace(/\/$/, "") === href ? "page" : undefined}
    >
      {label}
    </Link>
  );

  const dropdown = (label, items) => {
    const isOpen = openDropdown === label;
    return (
      <div className="dropdown">
        <button
          type="button"
          className="dropdown-button"
          aria-expanded={isOpen}
          onClick={() => setOpenDropdown(isOpen ? null : label)}
        >
          {label}
        </button>
        {isOpen && <div className="dropdown-menu">{items.map((item) => navLink(item.href, item.label))}</div>}
      </div>
    );
  };

  return (
    <header className="site-header" ref={header}>
      <div className="container">
        <Link className="logo" href="/" aria-label="JBA Ventures, home" onClick={closeAll}>
          <svg viewBox="0 0 48 44" aria-hidden="true">
            <path d="M2 2h9v40H2zM37 23h5v19h-5z" fill="#17364c" />
            <path d="M11 8l36 9v7L11 15z" fill="#b92f1d" />
          </svg>
          <span>
            {site.name}
            <small>{site.tagline}</small>
          </span>
        </Link>
        <button
          type="button"
          className="button button-light menu-button"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          Menu
        </button>
        <nav id="main-menu" aria-label="Main" className={menuOpen ? "main-menu is-open" : "main-menu"}>
          {navLink("/projects", "Our work")}
          {dropdown("Buildings", buildingMenu)}
          {dropdown("Products", productMenu)}
          {navLink("/design", "Design yours")}
          {navLink("/process", "How it works")}
          {navLink("/service-area", "Service area")}
          {navLink("/about", "About")}
          <Link className="button" href="/quote" onClick={closeAll}>
            Get a quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
