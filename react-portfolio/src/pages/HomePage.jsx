import Hero from "../sections/Hero";
import Marquee from "../sections/Marquee";
import About from "../sections/About";
import CoreValues from "../sections/CoreValues";
import Expertise from "../sections/Expertise";
import Experience from "../sections/Experience";
import Work from "../sections/Work";
import Research from "../sections/Research";
import Recognition from "../sections/Recognition";
import CredentialsPreview from "../sections/CredentialsPreview";
import Gallery from "../components/Gallery";
import Contact from "../sections/Contact";
import { useDocumentMeta } from "../hooks/useDocumentMeta";

export default function HomePage() {
  useDocumentMeta(
    "Dr. Thae Nu Khine — Healthcare Marketing, Data & AI",
    "Dr. Thae Nu Khine is a healthcare marketing, business intelligence and AI transformation leader based in Yangon, Myanmar. Explore her work, campaigns and credentials."
  );

  return (
    <main id="main">
      <Hero />
      <Marquee />
      <About />
      <CoreValues />
      <Expertise />
      <Experience />
      <Work />
      <Research />
      <Recognition />
      <CredentialsPreview />
      <Gallery />
      <Contact />
    </main>
  );
}
