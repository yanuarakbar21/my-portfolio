import gsap from "gsap";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type Project = {
  color: string;
  src: string;
  title: string;
};

const projects: Project[] = [
  {
    color: "#0f172a",
    src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    title: "Web Development",
  },
  {
    color: "#1e293b",
    src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
    title: "UI / UX Design",
  },
  {
    color: "#475569",
    src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80",
    title: "Frontend Engineering",
  },
  {
    color: "#1f2937",
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    title: "Product Consulting",
  },
];

const scaleAnimation = {
  closed: {
    scale: 0,
    transition: { duration: 0.4, ease: [0.32, 0, 0.67, 0] as const },
    x: "-50%",
    y: "-50%",
  },
  enter: {
    scale: 1,
    transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] as const },
    x: "-50%",
    y: "-50%",
  },
  initial: { scale: 0, x: "-50%", y: "-50%" },
};

type ModalState = { active: boolean; index: number };

export function Services() {
  const [modal, setModal] = useState<ModalState>({ active: false, index: 0 });

  return (
    <section
      id="work"
      className="py-24 overflow-hidden bg-background text-foreground border-b border-border"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-12">
          <h2 className="text-5xl md:text-7xl tracking-tighter font-black">
            Services.
          </h2>
          <p className="max-w-md font-medium text-muted-foreground text-sm md:text-base leading-relaxed">
            Tailored solutions for teams who want to move fast without
            sacrificing craft &mdash; from concept to production-ready interfaces.
          </p>
        </div>
        <div className="relative flex min-h-[50vh] items-center justify-center mt-12">
          <div className="flex w-full flex-col items-center justify-center">
            {projects.map((project, index) => (
              <ProjectItem
                index={index}
                key={project.title}
                setModal={setModal}
                title={project.title}
              />
            ))}
          </div>
          <Modal modal={modal} projects={projects} />
        </div>
      </div>
    </section>
  );
}

type ProjectProps = {
  index: number;
  title: string;
  setModal: (s: ModalState) => void;
};

function ProjectItem({ index, title, setModal }: ProjectProps) {
  return (
    <div
      className="group flex w-full cursor-pointer items-center justify-between border-border border-t px-4 md:px-12 py-12 transition-all duration-200 last:border-b hover:opacity-40"
      onMouseEnter={() => setModal({ active: true, index })}
      onMouseLeave={() => setModal({ active: false, index })}
    >
      <h3 className="m-0 font-bold text-3xl md:text-5xl lg:text-6xl tracking-tight transition-all duration-300 group-hover:translate-x-4">
        {title}
      </h3>
      <p className="hidden md:block font-semibold text-muted-foreground text-sm transition-all duration-300 group-hover:-translate-x-4">
        Design &amp; Development
      </p>
    </div>
  );
}

type ModalProps = {
  modal: ModalState;
  projects: Project[];
};

function Modal({ modal, projects }: ModalProps) {
  const { active, index } = modal;
  const modalContainer = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cursorLabel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const xMoveContainer = gsap.quickTo(modalContainer.current, "left", {
      duration: 0.8,
      ease: "power3",
    });
    const yMoveContainer = gsap.quickTo(modalContainer.current, "top", {
      duration: 0.8,
      ease: "power3",
    });
    const xMoveCursor = gsap.quickTo(cursor.current, "left", {
      duration: 0.5,
      ease: "power3",
    });
    const yMoveCursor = gsap.quickTo(cursor.current, "top", {
      duration: 0.5,
      ease: "power3",
    });
    const xMoveCursorLabel = gsap.quickTo(cursorLabel.current, "left", {
      duration: 0.45,
      ease: "power3",
    });
    const yMoveCursorLabel = gsap.quickTo(cursorLabel.current, "top", {
      duration: 0.45,
      ease: "power3",
    });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      xMoveContainer(clientX);
      yMoveContainer(clientY);
      xMoveCursor(clientX);
      yMoveCursor(clientY);
      xMoveCursorLabel(clientX);
      yMoveCursorLabel(clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <motion.div
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed z-30 flex h-[280px] w-[350px] items-center justify-center overflow-hidden bg-background rounded-3xl shadow-2xl border border-border"
        initial="initial"
        ref={modalContainer}
        variants={scaleAnimation}
      >
        <div
          className="absolute h-full w-full transition-[top] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ top: `${index * -100}%` }}
        >
          {projects.map((project) => (
            <div
              className="flex h-full w-full items-center justify-center"
              key={project.title}
              style={{ backgroundColor: project.color }}
            >
              <img
                alt={project.title}
                className="h-full w-full object-cover opacity-90 scale-105 hover:scale-100 transition-transform duration-700"
                src={project.src}
              />
            </div>
          ))}
        </div>
      </motion.div>
      <motion.div
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed z-40 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-600 font-semibold text-sm text-white shadow-xl"
        initial="initial"
        ref={cursor}
        variants={scaleAnimation}
      />
      <motion.div
        animate={active ? "enter" : "closed"}
        className="pointer-events-none fixed z-40 flex h-20 w-20 items-center justify-center rounded-full bg-transparent font-semibold text-sm text-white"
        initial="initial"
        ref={cursorLabel}
        variants={scaleAnimation}
      >
        View
      </motion.div>
    </>
  );
}
