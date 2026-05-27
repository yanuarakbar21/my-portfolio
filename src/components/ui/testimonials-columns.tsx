import React from "react";
import { motion } from "motion/react";

export type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

type Props = {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
};

export const TestimonialsColumn = ({
  className,
  testimonials,
  duration = 10,
}: Props) => {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, idx) => (
          <React.Fragment key={idx}>
            {testimonials.map(({ text, image, name, role }, i) => (
              <div
                className="p-8 rounded-3xl border border-border bg-card text-card-foreground shadow-lg hover:shadow-primary/5 transition-all duration-300 w-full max-w-sm"
                key={`${idx}-${i}`}
              >
                <div className="text-sm md:text-base leading-relaxed opacity-90">&ldquo;{text}&rdquo;</div>
                <div className="flex items-center gap-3 mt-6">
                  <img
                    width={40}
                    height={40}
                    src={image}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover border border-border"
                  />
                  <div className="flex flex-col">
                    <div className="font-semibold tracking-tight text-sm leading-5">
                      {name}
                    </div>
                    <div className="text-xs leading-5 text-muted-foreground tracking-tight">
                      {role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
