import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Button, buttonVariants } from "@/components/ui/button";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useScroll } from "@/hooks/use-scroll";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const scrolled = useScroll(10);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn("sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300", {
        "bg-background/95 supports-[backdrop-filter]:bg-background/50 border-border backdrop-blur-lg":
          scrolled,
      })}
    >
      <nav className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-6">
        <a href="#home" className="hover:bg-accent rounded-md p-2 transition-colors duration-200">
          <Wordmark className="h-4" />
        </a>
        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              className={buttonVariants({ variant: "ghost", className: "cursor-pointer" })}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle />
          <Button className="rounded-full cursor-pointer hover:scale-105 transition-transform duration-200 ml-2">
            Let's Talk
          </Button>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            size="icon"
            variant="outline"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="cursor-pointer"
          >
            <MenuToggleIcon open={open} className="size-5" duration={300} />
          </Button>
        </div>
      </nav>
      <MobileMenu open={open}>
        <div className="grid gap-y-2 pt-8">
          {links.map((link) => (
            <a
              key={link.label}
              className={buttonVariants({
                variant: "ghost",
                className: "justify-start text-lg py-6 cursor-pointer",
              })}
              href={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-2 pb-8">
          <Button className="w-full py-6 rounded-xl text-base cursor-pointer">
            Let's Talk
          </Button>
        </div>
      </MobileMenu>
    </header>
  );
}

type MobileMenuProps = {
  open: boolean;
  children: React.ReactNode;
};

function MobileMenu({ open, children }: MobileMenuProps) {
  if (!open || typeof window === "undefined") return null;
  return createPortal(
    <div
      id="mobile-menu"
      className={cn(
        "bg-background/95 supports-[backdrop-filter]:bg-background/50 backdrop-blur-lg",
        "fixed top-16 right-0 bottom-0 left-0 z-40 flex flex-col overflow-hidden border-t border-border md:hidden"
      )}
    >
      <div className="size-full p-6 flex flex-col justify-between gap-2 animate-(--animate-zoom-in-97)">
        {children}
      </div>
    </div>,
    document.body
  );
}

function Wordmark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 120 20" fill="currentColor" {...props}>
      <text
        x="0"
        y="15"
        fontFamily="Inter, sans-serif"
        fontSize="15"
        fontWeight="900"
        letterSpacing="-0.03em"
      >
        yanuar akbar.
      </text>
    </svg>
  );
}
