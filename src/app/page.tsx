import { About } from "@/components/About";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Packages } from "@/components/Packages";
import { Skills } from "@/components/Skills";
import { Ticker } from "@/components/Ticker";
import { Work } from "@/components/Work";

export default function HomePage() {
  return (
    <EnquiryProvider>
      <a href="#top" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-cream focus:p-4">
        Skip to content
      </a>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Skills />
        <Ticker />
        <Work />
        <Packages />
        <Contact />
      </main>
    </EnquiryProvider>
  );
}
