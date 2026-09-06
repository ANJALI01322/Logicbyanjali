import Button from "@/components/ui/Button";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Button href="#work">
        Explore Work
      </Button>

      <Button
        href="/Anjali_kumariResume(0).pdf"
        variant="secondary"
      >
        Download Resume
      </Button>
    </div>
  );
}