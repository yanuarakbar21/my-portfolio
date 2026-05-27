import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { InfiniteSlider } from "@/components/ui/infinite-slider";
import {
  ArrowUpRightIcon,
  MailIcon,
  MapPinIcon,
  GithubIcon,
  LinkedinIcon,
  TwitterIcon,
} from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "#", icon: GithubIcon },
  { label: "LinkedIn", href: "#", icon: LinkedinIcon },
  { label: "Twitter", href: "#", icon: TwitterIcon },
];

const marqueeWords = [
  "React",
  "TypeScript",
  "Next.js",
  "Tailwind",
  "GSAP",
  "Motion",
  "Figma",
  "Node.js",
  "PostgreSQL",
  "Vite",
  "Design",
  "Code",
];

export function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.8],
    [
      "inset(40% 10% 40% 10% round 2rem)",
      "inset(0% 0% 0% 0% round 0rem)",
    ]
  );

  const scale = useTransform(scrollYProgress, [0, 0.8], [0.85, 1]);

  return (
    <footer
      ref={containerRef}
      id="contact"
      className="relative min-h-screen bg-background"
    >
      <motion.div
        style={{ clipPath, scale }}
        className="relative flex min-h-screen flex-col items-center justify-between overflow-hidden bg-foreground text-background"
      >
        {/* Diagonal Marquee Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.04]"
        >
          <div className="absolute inset-0 -rotate-12 scale-150 flex flex-col gap-8 -translate-y-1/4">
            {Array.from({ length: 8 }).map((_, i) => (
              <InfiniteSlider
                key={i}
                gap={32}
                speed={60 + i * 10}
                reverse={i % 2 === 1}
              >
                {marqueeWords.map((word) => (
                  <span
                    key={word}
                    className="text-6xl md:text-8xl font-black tracking-tighter whitespace-nowrap"
                  >
                    {word}
                  </span>
                ))}
              </InfiniteSlider>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex w-full max-w-5xl flex-1 flex-col justify-center px-6 py-24 md:py-32">
          {/* Giant Headline */}
          <div className="mb-16">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest opacity-50">
              Let's collaborate
            </p>
            <h2 className="text-5xl md:text-7xl lg:text-[6rem] font-black tracking-tighter leading-none">
              Got a project?
              <br />
              <span className="opacity-50">Let's talk.</span>
            </h2>
          </div>

          {/* CTA Row */}
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <MagneticButton>
              <a
                href="mailto:hello@yanuarakbar.dev"
                className="group flex items-center gap-3 rounded-full bg-background px-8 py-4 text-foreground font-semibold text-lg transition-transform duration-300 hover:scale-105"
              >
                <MailIcon className="size-5" />
                hello@yanuarakbar.dev
                <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <div className="flex items-center gap-1 opacity-60">
              <MapPinIcon className="size-4" />
              <span className="text-sm">Indonesia</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 w-full border-t border-background/10">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
            <p className="text-sm opacity-50">
              © {new Date().getFullYear()} Yanuar Akbar. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <MagneticButton key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center justify-center rounded-full border border-background/20 p-3 transition-colors duration-200 hover:bg-background/10"
                    aria-label={link.label}
                  >
                    <link.icon className="size-4" />
                  </a>
                </MagneticButton>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) * 0.3;
    const y = (e.clientY - top - height / 2) * 0.3;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
