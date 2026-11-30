import Button from "@/components/ui/Button";

export default function HeroButtons() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-4">
      <Button href="#work">
        Explore Projects →
      </Button>

      <Button
        href="/Anjali_kumariResume(0).pdf"
        variant="secondary"
        target="_blank"
        rel="noopener noreferrer"
      >
        Download Resume
      </Button>
    </div>
  );
}
