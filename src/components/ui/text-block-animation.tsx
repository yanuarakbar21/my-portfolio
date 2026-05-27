import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = {
  children: React.ReactNode;
  animateOnScroll?: boolean;
  delay?: number;
  blockColor?: string;
  stagger?: number;
  duration?: number;
};

export default function TextBlockAnimation({
  children,
  animateOnScroll = true,
  delay = 0,
  blockColor = "#6366f1",
  stagger = 0.15,
  duration = 0.6,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRendered, setIsRendered] = useState(false);

  // Parse text content and split by manual newlines or just wrap elements
  useEffect(() => {
    if (!containerRef.current) return;
    
    // We can extract text content and split it, or if it's rich elements we can just animate them.
    // To make it open-source compatible without premium SplitText, we wrap the direct elements
    // or parse simple text. Let's make a beautiful hybrid:
    setIsRendered(true);
  }, []);

  useGSAP(
    () => {
      if (!isRendered || !containerRef.current) return;

      // Find all target text items or blocks inside the container
      // If we have custom structured headers, we can target sub-elements (like blocks, spans, or lines)
      const targets = containerRef.current.querySelectorAll(".reveal-item");
      if (targets.length === 0) return;

      const blocks: HTMLDivElement[] = [];

      targets.forEach((targetEl) => {
        const htmlTarget = targetEl as HTMLElement;
        htmlTarget.style.position = "relative";
        htmlTarget.style.display = htmlTarget.tagName === "SPAN" ? "inline-block" : "block";

        // Create the block overlay div
        const block = document.createElement("div");
        block.style.position = "absolute";
        block.style.top = "0";
        block.style.left = "0";
        block.style.width = "100%";
        block.style.height = "100%";
        block.style.backgroundColor = blockColor;
        block.style.zIndex = "10";
        block.style.transform = "scaleX(0)";
        block.style.transformOrigin = "left center";
        block.style.borderRadius = "4px";

        htmlTarget.appendChild(block);
        
        // Hide the original content initially
        const contentSpan = htmlTarget.querySelector(".reveal-content") as HTMLElement;
        if (contentSpan) {
          gsap.set(contentSpan, { opacity: 0 });
        } else {
          // If no reveal-content, wrap inner content
          const text = htmlTarget.innerHTML;
          htmlTarget.innerHTML = `<span class="reveal-content" style="opacity: 0; display: inline-block;">${text}</span>`;
          htmlTarget.appendChild(block);
        }

        blocks.push(block);
      });

      const timeline = gsap.timeline({
        scrollTrigger: animateOnScroll
          ? {
              trigger: containerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            }
          : undefined,
        delay,
      });

      // Animate the reveal blocks scaleX: 0 -> 1
      timeline.to(blocks, {
        scaleX: 1,
        duration,
        stagger,
        ease: "expo.inOut",
        transformOrigin: "left center",
      })
      // Reveal the content inside the blocks halfway
      .set(
        containerRef.current.querySelectorAll(".reveal-content"),
        {
          opacity: 1,
        },
        `<${duration / 2}`
      )
      // Slide the blocks scaleX: 1 -> 0 (right out)
      .to(
        blocks,
        {
          scaleX: 0,
          duration,
          stagger,
          ease: "expo.inOut",
          transformOrigin: "right center",
        },
        `<${duration * 0.4}`
      );
    },
    {
      scope: containerRef,
      dependencies: [isRendered, animateOnScroll, delay, blockColor, stagger, duration],
    }
  );

  // We automatically inject .reveal-item classes to children elements
  // so that developers don't have to manually label everything.
  const renderChildren = () => {
    // If it's a single element or a rich block, let's render it and we'll dynamically add class in useEffect
    return children;
  };

  // We'll write a helper to automatically add reveal classes to simple text or key tags on mount
  useEffect(() => {
    if (!containerRef.current) return;
    
    // Auto-wrap lines if they are direct tags or wrap br splits
    const childrenNodes = containerRef.current.children;
    if (childrenNodes.length > 0) {
      Array.from(childrenNodes).forEach((child) => {
        child.classList.add("reveal-item");
      });
    } else {
      // It's just a text node
      const text = containerRef.current.innerHTML;
      containerRef.current.innerHTML = `<span class="reveal-item block">${text}</span>`;
    }
  }, [children]);

  return (
    <div ref={containerRef} className="relative select-text">
      {renderChildren()}
    </div>
  );
}
