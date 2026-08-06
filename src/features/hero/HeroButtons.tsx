import Button from "@/components/ui/Button";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Button href="#work">
        Explore Work
      </Button>

      <Button
        href="/resume.pdf"
        variant="secondary"
      >
        Download Resume
      </Button>
    </div>
  );
}