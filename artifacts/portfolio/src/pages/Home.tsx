import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Skills } from "../components/Skills";
import { Experience } from "../components/Experience";
import { Projects } from "../components/Projects";
import { Publications } from "../components/Publications";
import { Certifications } from "../components/Certifications";
import { BeyondWork } from "../components/BeyondWork";
import { Contact, Footer } from "../components/Contact";
import { Reveal } from "../components/Reveal";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Reveal><About /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Experience /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Publications /></Reveal>
      <Reveal><Certifications /></Reveal>
      <Reveal><BeyondWork /></Reveal>
      <Reveal><Contact /></Reveal>
      <Footer />
    </main>
  );
}
