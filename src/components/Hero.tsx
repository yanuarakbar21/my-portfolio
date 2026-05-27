import { ArrowRightIcon, MessageCircleIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LogoCloud } from "@/components/ui/logo-cloud";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <>
      <section
        id="home"
        className="mx-auto w-full max-w-5xl relative overflow-hidden px-6"
      >
        {/* Top Shades */}
        <div
          aria-hidden="true"
          className="absolute inset-0 isolate hidden overflow-hidden contain-strict lg:block pointer-events-none"
        >
          <div className="absolute inset-0 -top-14 isolate -z-10 bg-[radial-gradient(45%_80%_at_50%_0%,color-mix(in_oklch,var(--color-foreground)_8%,transparent),transparent)] contain-strict" />
        </div>

        {/* Bold Faded Side Borders */}
        <div
          aria-hidden="true"
          className="absolute inset-0 mx-auto hidden min-h-screen w-full max-w-5xl lg:block pointer-events-none"
        >
          <div className="[mask-image:linear-gradient(to_bottom,black_80%,transparent)] absolute inset-y-0 left-0 z-10 h-full w-px bg-foreground/15" />
          <div className="[mask-image:linear-gradient(to_bottom,black_80%,transparent)] absolute inset-y-0 right-0 z-10 h-full w-px bg-foreground/15" />
        </div>

        {/* main content */}
        <div className="relative flex flex-col items-center justify-center gap-6 pt-24 pb-20 md:pt-32 md:pb-28">
          {/* Inner faded guide lines */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 size-full overflow-hidden pointer-events-none"
          >
            <div className="absolute inset-y-0 left-4 w-px bg-gradient-to-b from-transparent via-border to-border md:left-8 opacity-40" />
            <div className="absolute inset-y-0 right-4 w-px bg-gradient-to-b from-transparent via-border to-border md:right-8 opacity-40" />
            <div className="absolute inset-y-0 left-8 w-px bg-gradient-to-b from-transparent via-border/50 to-border/50 md:left-12 opacity-30" />
            <div className="absolute inset-y-0 right-8 w-px bg-gradient-to-b from-transparent via-border/50 to-border/50 md:right-12 opacity-30" />
          </div>

          <a
            className={cn(
              "group mx-auto flex w-fit items-center gap-3 rounded-full border border-border bg-card px-4 py-1.5 shadow-sm hover:bg-accent transition-all duration-300",
              "animate-fade-in animate-slide-in-from-bottom-10"
            )}
            href="#work"
          >
            <SparklesIcon className="size-3.5 text-primary animate-pulse" />
            <span className="text-xs font-medium">Available for freelance</span>
            <span className="block h-4 border-l border-border" />
            <ArrowRightIcon className="size-3 duration-150 ease-out group-hover:translate-x-1" />
          </a>

          <h1 className="text-center text-5xl font-black tracking-tighter md:text-6xl lg:text-7xl text-balance leading-[1.1] animate-fade-in">
            Building digital <br className="hidden sm:inline" /> experiences that feel alive
          </h1>

          <p className="mx-auto max-w-lg text-center text-base text-muted-foreground tracking-wide sm:text-lg md:text-xl leading-relaxed animate-fade-in">
            Hi, I'm Yanuar Akbar &mdash; a developer crafting <br className="hidden md:inline" />
            immersive interfaces where code meets digital craft.
          </p>

          <div className="flex flex-row flex-wrap items-center justify-center gap-4 pt-4 animate-fade-in">
            <Button className="rounded-full px-6 py-5 text-sm font-semibold cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105" variant="secondary">
              <MessageCircleIcon className="size-4 mr-2" />
              Book a Call
            </Button>
            <Button className="rounded-full px-6 py-5 text-sm font-semibold cursor-pointer shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              View Work
              <ArrowRightIcon className="size-4 ms-2" />
            </Button>
          </div>
        </div>
      </section>

      <LogosSection />
    </>
  );
}

function LogosSection() {
  return (
    <section className="relative space-y-4 border-t border-border pt-8 pb-12 bg-muted/20">
      <h2 className="text-center font-semibold text-sm text-muted-foreground tracking-widest uppercase md:text-base">
        Crafted with <span className="text-foreground font-bold">modern tools</span>
      </h2>
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <LogoCloud logos={techLogos} />
      </div>
    </section>
  );
}

const techLogos = [
  { src: "https://cdn.simpleicons.org/react/61DAFB", alt: "React" },
  { src: "https://cdn.simpleicons.org/typescript/3178C6", alt: "TypeScript" },
  { src: "https://cdn.simpleicons.org/nextdotjs/000000", alt: "Next.js" },
  { src: "https://cdn.simpleicons.org/tailwindcss/06B6D4", alt: "Tailwind" },
  { src: "https://cdn.simpleicons.org/nodedotjs/339933", alt: "Node.js" },
  { src: "https://cdn.simpleicons.org/vite/646CFF", alt: "Vite" },
  { src: "https://cdn.simpleicons.org/postgresql/4169E1", alt: "PostgreSQL" },
  { src: "https://cdn.simpleicons.org/figma/F24E1E", alt: "Figma" },
];
