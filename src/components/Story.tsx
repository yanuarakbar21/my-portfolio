import TextBlockAnimation from "@/components/ui/text-block-animation";

export function Story() {
  return (
    <section
      id="about"
      className="relative w-full bg-background text-foreground"
    >
      {/* 1. THE HOOK */}
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-24">
        <div className="max-w-4xl w-full">
          <TextBlockAnimation
            blockColor="#6366f1"
            animateOnScroll={true}
            duration={0.8}
          >
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-tight">
              I don't just write code.
              <br />
              <span className="inline-block bg-foreground text-background px-4 py-2 rounded-2xl mt-4">
                I craft experiences.
              </span>
            </h2>
          </TextBlockAnimation>
        </div>
      </div>

      {/* 2. THE PITCH */}
      <div className="min-h-[80vh] flex flex-col justify-center items-center px-6 py-24 bg-muted/30 border-y border-border">
        <div className="max-w-3xl w-full space-y-16">
          <TextBlockAnimation blockColor="#10b981" duration={0.7}>
            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              This is what I do.
            </h3>
          </TextBlockAnimation>

          <TextBlockAnimation blockColor="#f59e0b" stagger={0.03}>
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground font-medium">
              You stopped scrolling because the motion caught your eye. That's
              the power of <strong className="text-foreground">GSAP</strong> and <strong className="text-foreground">React</strong>{" "}
              properly combined. I build bespoke interfaces for teams who
              aren't satisfied with &ldquo;good enough.&rdquo;
            </p>
          </TextBlockAnimation>

          <div className="pl-6 border-l-4 border-indigo-500">
            <TextBlockAnimation blockColor="#8b5cf6" duration={0.6}>
              <p className="text-lg md:text-xl italic text-muted-foreground font-medium">
                &ldquo;If you want your product to feel alive, we should talk.&rdquo;
              </p>
            </TextBlockAnimation>
          </div>
        </div>
      </div>
    </section>
  );
}
