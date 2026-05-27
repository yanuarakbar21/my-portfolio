import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, X, MessageSquare, Briefcase, User } from "lucide-react";

type Props = {
  onAddTestimonial: (t: { name: string; role: string; text: string; image: string }) => void;
};

export function EmptyTestimonial({ onAddTestimonial }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [text, setText] = useState("");
  const [image, setImage] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80");

  const avatarOptions = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role || !text) return;
    
    onAddTestimonial({
      name,
      role,
      text,
      image,
    });
    
    // Reset Form
    setName("");
    setRole("");
    setText("");
    setIsModalOpen(false);
    setIsOpen(false);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center py-20 px-4">
      {/* Title */}
      <div className="mb-16 text-center">
        <h3 className="text-3xl font-extrabold tracking-tight text-foreground md:text-4xl lg:text-5xl">
          Wall of{" "}
          <motion.span
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="relative cursor-pointer inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-border text-primary hover:bg-primary/10 transition-colors duration-300"
          >
            Love
            <motion.span
              animate={isHovered ? { scale: [1, 1.2, 1] } : { scale: 1 }}
              transition={{
                duration: 0.6,
                repeat: isHovered ? Infinity : 0,
                ease: "easeInOut",
              }}
              className="inline-block"
            >
              💖
            </motion.span>
          </motion.span>
        </h3>
        <p className="mt-4 text-muted-foreground text-sm max-w-sm mx-auto font-medium">
          Click the folder or the plus icon to add your own testimonial and watch the columns start spinning!
        </p>
      </div>

      {/* Interactive Folder Empty State */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-72 h-48 relative group cursor-pointer mb-12"
        style={{ perspective: 1000 }}
      >
        {/* FOLDER BACK */}
        <div className="absolute inset-x-0 bottom-0 h-[85%] rounded-2xl bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 shadow-md flex items-end justify-center pb-4 transition-colors duration-300">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-neutral-400 dark:text-neutral-500">
            Yanuar Akbar &bull; Archives
          </span>
        </div>

        {/* PAPER SHEET (SLIDES UP ON CLICK) */}
        <motion.div
          animate={isOpen ? { y: -50, scale: 1.02 } : { y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="absolute inset-x-4 top-2 h-[80%] rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-xl p-4 flex flex-col justify-between"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
            <div className="h-1.5 w-16 bg-neutral-200 dark:bg-neutral-800 rounded-full" />
            <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full" />
            <div className="h-2 w-[85%] bg-neutral-100 dark:bg-neutral-800 rounded-full" />
            <div className="h-2 w-[90%] bg-neutral-100 dark:bg-neutral-800 rounded-full" />
          </div>
          <div className="text-center font-bold text-xs text-primary/70 dark:text-neutral-400 py-1">
            No testimonials yet.
          </div>
        </motion.div>

        {/* FOLDER FRONT COVER (OPENS / TILTS FORWARD ON HOVER / OPEN) */}
        <motion.div
          animate={
            isOpen
              ? { rotateX: -30, y: 15, scale: 0.98 }
              : isHovered
              ? { rotateX: -15, y: 5 }
              : { rotateX: 0, y: 0 }
          }
          transition={{ type: "spring", stiffness: 250, damping: 22 }}
          style={{ transformOrigin: "bottom center" }}
          className="absolute inset-x-0 bottom-0 h-[85%] rounded-2xl bg-neutral-300 dark:bg-neutral-750 border border-neutral-400 dark:border-neutral-700 shadow-inner flex flex-col items-center justify-center transition-colors duration-300"
        >
          {/* Cover Tab */}
          <div className="absolute top-0 left-4 -translate-y-[99%] h-4 w-16 bg-neutral-300 dark:bg-neutral-750 border-t border-x border-neutral-400 dark:border-neutral-700 rounded-t-lg transition-colors duration-300" />

          {/* Folder Flap Details */}
          <div className="w-12 h-1 bg-neutral-400 dark:bg-neutral-600 rounded-full opacity-40 mb-3" />
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(true);
            }}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center cursor-pointer hover:shadow-primary/20 transition-shadow duration-300"
            aria-label="Add Testimonial"
          >
            <Plus className="size-6 stroke-[3px]" />
          </motion.button>
        </motion.div>
      </div>

      {/* Modal Dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-card text-card-foreground border border-border shadow-2xl rounded-3xl p-6 md:p-8 z-10"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-muted text-muted-foreground transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
              
              <h4 className="text-xl font-bold tracking-tight mb-2">Write a Testimonial</h4>
              <p className="text-muted-foreground text-xs font-medium mb-6">
                Be the first to share your experience working with Yanuar Akbar!
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                    <User className="size-3.5" /> Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-4 py-2 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                    <Briefcase className="size-3.5" /> Role / Company
                  </label>
                  <input
                    type="text"
                    required
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="e.g. Founder, Cyberdyne Systems"
                    className="w-full px-4 py-2 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-muted-foreground flex items-center gap-1.5">
                    <MessageSquare className="size-3.5" /> Your Testimonial
                  </label>
                  <textarea
                    required
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Yanuar's attention to detail is unmatched..."
                    rows={4}
                    className="w-full px-4 py-2 text-sm rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground block">
                    Choose an Avatar
                  </label>
                  <div className="flex gap-3">
                    {avatarOptions.map((avatarUrl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setImage(avatarUrl)}
                        className={`w-12 h-12 rounded-full overflow-hidden border-2 cursor-pointer transition-all duration-200 ${
                          image === avatarUrl ? "border-primary scale-110" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                      >
                        <img src={avatarUrl} alt="Avatar option" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  Submit Testimonial
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
