"use client";

import { useCallback, useState } from "react";

import Container from "@/components/common/Container";
import Navbar from "@/components/navigation/Navbar";
import Intro from "@/components/intro/Intro";

import Hero from "@/features/hero/Hero";
import { About } from "@/features/about";
import { TechStack } from "@/features/tech-stack";
import { Projects } from "@/features/projects";
import { Journey } from "@/features/journey";
import { Contact } from "@/features/contact";
import { Footer } from "@/components/footer";
import { Certifications } from "@/features/certifications";


export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {/* Opening Animation */}
      {showIntro && <Intro onComplete={handleIntroComplete} />}

      {/* Existing Portfolio */}
      <Navbar />

      <main className="relative w-full max-w-full overflow-x-hidden">
        <Container>
          <Hero />
        </Container>
        
        <About />

        <TechStack />

        <Projects />

        <Journey />

        <Certifications />

        <Contact />

        <Footer />
      </main>
    </>
  );
}