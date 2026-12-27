import { useEffect, useState } from "react";
import About from "./pages/About";
import Manifesto from "./pages/Manifesto";
import Research from "./pages/Research";

// Hash routes (#/ and #/manifesto) work on any static host without server config.
const pages = {
  "#/": { name: "About", title: "Isotope — Software Maintenance, Rethought", Page: About },
  "#/manifesto": { name: "Manifesto", title: "Manifesto — Isotope", Page: Manifesto },
  "#/research": { name: "Research", title: "Research — Isotope", Page: Research },
};
type Route = keyof typeof pages;

function currentRoute(): Route {
  return window.location.hash in pages ? (window.location.hash as Route) : "#/";
}

export default function App() {
  const [route, setRoute] = useState(currentRoute);

  useEffect(() => {
    const onChange = () => {
      setRoute(currentRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const { title, Page } = pages[route];
  useEffect(() => {
    document.title = title;
  }, [title]);

  return (
    <>
      <nav aria-label="Primary">
        {(Object.keys(pages) as Route[]).map((r) => (
          <a key={r} href={r} aria-current={r === route ? "page" : undefined}>
            {pages[r].name}
          </a>
        ))}
      </nav>

      <main key={route}>
        <Page />
      </main>

      <footer>
        <p>
          An independent engineering project by{" "}
          <a href="https://joelmusonda.vercel.app/">Joel Musonda</a>.
        </p>
        <p>© 2026</p>
      </footer>
    </>
  );
}
