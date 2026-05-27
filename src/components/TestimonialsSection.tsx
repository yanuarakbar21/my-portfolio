import { useState } from "react";
import {
  TestimonialsColumn,
  type Testimonial,
} from "@/components/ui/testimonials-columns";
import { EmptyTestimonial } from "@/components/EmptyTestimonial";
import { Button } from "@/components/ui/button";
import { Trash2, RotateCcw } from "lucide-react";

const initialTestimonials: Testimonial[] = [
  {
    text: "Shipped our redesign 2 weeks ahead of schedule. Best frontend engineer we've worked with — communication was crystal clear the whole way.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    name: "Briana Patton",
    role: "Product Manager, Acme",
  },
  {
    text: "Clean code, thoughtful architecture, and great taste. The handoff was smoother than any contractor we've hired.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    name: "Bilal Ahmed",
    role: "Engineering Lead",
  },
  {
    text: "The animations and polish took our landing page from boring to 'wait how did you do that?' Conversions up 40%.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    name: "Saman Malik",
    role: "Head of Growth",
  },
  {
    text: "Seamless collaboration with our design team. Translated every Figma detail perfectly into code.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    name: "Omar Raza",
    role: "CEO, StartupCo",
  },
  {
    text: "Performance-obsessed in the best way. Lighthouse scores went from 60 to 98 after the refactor.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    name: "Zainab Hussain",
    role: "CTO",
  },
  {
    text: "Delivered exactly what we briefed, then suggested three improvements we hadn't thought of. Rare combo.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    name: "Aliza Khan",
    role: "Product Designer",
  },
];

export function TestimonialsSection() {
  const [list, setList] = useState<Testimonial[]>(initialTestimonials);

  const handleAdd = (newTestimonial: Testimonial) => {
    setList((prev) => [...prev, newTestimonial]);
  };

  const handleClear = () => {
    setList([]);
  };

  const handleReset = () => {
    setList(initialTestimonials);
  };

  // Divide testimonials into 3 columns
  const firstCol = list.filter((_, i) => i % 3 === 0);
  const secondCol = list.filter((_, i) => i % 3 === 1);
  const thirdCol = list.filter((_, i) => i % 3 === 2);

  return (
    <section id="testimonials" className="py-24 border-b border-border bg-muted/10 relative overflow-hidden">
      {/* Dynamic Tester Controls (Subtle and Sleek) */}
      <div className="absolute top-6 right-6 z-20 flex gap-2">
        {list.length > 0 ? (
          <Button
            size="sm"
            variant="outline"
            className="rounded-full text-xs h-8 bg-card cursor-pointer border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
            onClick={handleClear}
          >
            <Trash2 className="size-3.5 mr-1" />
            Clear (Test Empty Folder)
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="rounded-full text-xs h-8 bg-card cursor-pointer border-border hover:bg-primary/10"
            onClick={handleReset}
          >
            <RotateCcw className="size-3.5 mr-1" />
            Reset Default Testimonials
          </Button>
        )}
      </div>

      {list.length === 0 ? (
        <EmptyTestimonial onAddTestimonial={handleAdd} />
      ) : (
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter">
              Loved by <span className="text-indigo-500">ambitious teams</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-sm md:text-base font-semibold leading-relaxed">
              Don't take my word for it. Here is what engineering leads, product managers, and founders say about my craft.
            </p>
          </div>

          {/* Testimonial Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-h-[640px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
            <TestimonialsColumn
              testimonials={firstCol}
              duration={15}
              className="flex flex-col gap-6"
            />
            <TestimonialsColumn
              testimonials={secondCol}
              duration={22}
              className="flex flex-col gap-6"
            />
            <TestimonialsColumn
              testimonials={thirdCol}
              duration={18}
              className="flex flex-col gap-6"
            />
          </div>
        </div>
      )}
    </section>
  );
}
