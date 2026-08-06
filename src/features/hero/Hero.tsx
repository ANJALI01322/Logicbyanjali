import HeroButtons from "./HeroButtons";
import HeroContent from "./HeroContent";
import HeroVisual from "./HeroVisual";
import TechStack from "./TechStack";
import { FadeIn } from "@/components/animations";

export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-80px)] items-center">
      <div className="grid w-full items-center gap-20 lg:grid-cols-2">
         <FadeIn>
           <div>
            <HeroContent />
            <HeroButtons />
           </div>
          </FadeIn>

        <FadeIn>
          <HeroVisual />
        </FadeIn>
      </div>
    </section>
  );
}