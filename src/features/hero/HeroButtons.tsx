import Button from "@/components/ui/Button";

export default function HeroButtons() {
  return (
    <div className="mt-6 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
      <Button href="#work" className="w-full sm:w-auto justify-center text-center">
        Explore Projects →
      </Button>

      <Button
        href="/Anjali_kumariResume(0).pdf"
        variant="secondary"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full sm:w-auto justify-center text-center"
      >
        Download Resume
      </Button>
    </div>
  );
}
