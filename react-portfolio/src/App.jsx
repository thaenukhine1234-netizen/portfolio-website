import { useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import BackToTop from "./components/BackToTop";
import HomePage from "./pages/HomePage";
import CredentialsPage from "./pages/CredentialsPage";
import NotFoundPage from "./pages/NotFoundPage";
import {
  useCounters,
  useReveal,
  useScrollSpy,
} from "./hooks/usePageEffects";

function Effects() {
  const { pathname } = useLocation();
  useReveal([pathname]);
  useCounters([pathname]);
  useScrollSpy(pathname);
  return null;
}

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (!target) return;
        target.scrollIntoView({
          behavior: "smooth",
          block: pathname === "/certifications" ? "center" : "start",
        });
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, key]);

  return null;
}

function PageTransition({ children }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="page-transition">
      {children}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteHeader />
      <Effects />
      <ScrollManager />
      <PageTransition>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/certifications" element={<CredentialsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageTransition>
      <SiteFooter />
      <BackToTop />
    </BrowserRouter>
  );
}
