import Container from "@/components/common/Container";
import Navbar from "@/components/navigation/Navbar";
import Hero from "@/features/hero/Hero";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <Container>
        <Hero />
      </Container>
    </main>
  );
}