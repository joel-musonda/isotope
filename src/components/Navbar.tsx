import { Logo } from "./Logo";

export type Route = "about" | "principles" | "research";

const links: { route: Route; label: string; href: string }[] = [
  { route: "about", label: "About", href: "#/about" },
  { route: "principles", label: "Principles", href: "#/principles" },
  { route: "research", label: "Research", href: "#/research" },
];

export function Navbar({ route }: { route: Route }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="nav-brand" href="#/" aria-label="Isotope home">
          <Logo className="nav-logo" />
          <span className="nav-brand-name">Isotope</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.route}
              href={link.href}
              className={route === link.route ? "is-active" : undefined}
              aria-current={route === link.route ? "page" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
