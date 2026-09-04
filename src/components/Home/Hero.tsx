import { Button } from "@/components/ui/button";
import SocialMedia from "@/components/SocialMediaButton";
import TypewriterCycle from "@/components/TypeWriterCycle";

interface HeroProps {
  phrases: string[];
  description: string;
}

const Hero = ({ phrases, description }: HeroProps) => {
  return (
    <section
      id="hero"
      className="reveal flex flex-col xl:flex-row items-center justify-center xl:justify-between space-y-5 pt-28 pb-20 lg:pt-36 lg:pb-24"
      itemScope
      itemType="http://schema.org/Person"
    >
      <div className="xl:max-w-xl flex flex-col items-center xl:items-start space-y-5">
        <img
          src="/profile-picture.jpeg"
          alt="Deren Tanaphan"
          className="w-36 h-36 rounded-full border border-brand-300 object-cover"
          loading="eager"
          width={144}
          height={144}
          itemProp="image"
        />
        <p
          className="text-base lg:text-lg font-bold uppercase tracking-widest text-brand-500 mb-1"
          itemProp="name"
        >
          Hi, I'm Deren
        </p>
        <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-center xl:text-left dark:text-neutral-100 text-neutral-900">
          Making systems run <span className="text-brand-500">faster</span>,
          scale <span className="text-brand-500">smoother</span>, and behave
          under <span className="text-brand-500">heavy load</span>.
        </h1>
      </div>
      <div className="xl:max-w-xl flex flex-col items-center xl:items-start space-y-5">
        <h2 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-center xl:text-left dark:text-neutral-100 text-neutral-900 min-h-[2.5rem]">
          <TypewriterCycle
            phrases={phrases}
            typingSpeed={100}
            deletingSpeed={50}
            pauseDuration={3000}
          />
        </h2>
        <p
          className="font-medium text-base lg:text-lg text-center xl:text-left leading-snug dark:text-neutral-400 text-neutral-600"
          itemProp="description"
        >
          {description}
        </p>
        <div className="flex flex-col xl:flex-row items-center space-y-5 xl:space-y-0 xl:space-x-5">
          <Button
            asChild
            variant="defaultCustom"
            size="lg"
            className="btn-coffee glow-pulse font-bold text-lg xl:text-xl"
          >
            <a
              href="https://trakteer.id/levireg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Support Deren Tanaphan by buying a coffee"
            >
              Buy Me a Coffee
            </a>
          </Button>
          <SocialMedia />
        </div>
      </div>
    </section>
  );
};

export default Hero;
