import { useEffect, useState } from "react";
import { Footer } from "./components/Footer";
import { Navbar } from "./components/Navbar";
import type { Route } from "./components/Navbar";
import { AboutPage } from "./pages/About";
import { PrinciplesPage } from "./pages/Principles";
import { ResearchPage } from "./pages/Research";

const titles: Record<Route, string> = {
  about: "Isotope — Software Maintenance, Rethought",
  principles: "Principles — Isotope",
  research: "Research — Isotope",
};

function parseRoute(): Route {
  const value = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  if (value === "principles" || value === "manifesto") return "principles";
  if (value === "research") return "research";
  return "about";
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute());
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    document.title = titles[route];
  }, [route]);

  return (
    <>
      <Navbar route={route} />
      <main className="page">
        <span className="rail" aria-hidden="true" />
        <div className="page-body" key={route}>
          {route === "about" && <AboutPage />}
          {route === "principles" && <PrinciplesPage />}
          {route === "research" && <ResearchPage />}
          <Footer />
        </div>
      </main>
    </>
  );
}
