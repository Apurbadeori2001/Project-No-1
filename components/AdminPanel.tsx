"use client";

import { useStore, SectionTag } from "@/lib/store";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, X } from "lucide-react";

export function AdminPanel() {
  const { addPost } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [sectionTag, setSectionTag] = useState<SectionTag>("Hero");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageUrl) return;
    
    addPost({ title, image_url: imageUrl, section_tag: sectionTag });
    
    // Clear form
    setTitle("");
    setImageUrl("");
    // Give brief success feedback (in a real app we'd use a toast)
    alert(`Post added to ${sectionTag} section! Scroll and remount/refresh to see it in randomized order.`);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 w-12 h-12 bg-[var(--color-saki-dark)] text-white border border-white/20 rounded-full shadow-2xl flex items-center justify-center hover:bg-white/10 transition-colors"
        aria-label="Open Admin Dashboard"
      >
        <Settings className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white/5 backdrop-blur-xl border border-white/10 w-full max-w-sm rounded-[24px] p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-3 h-3 text-white" />
              </button>

              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-[10px] font-bold uppercase text-white/60">Admin Manager Dashboard</span>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                      <label className="block text-[10px] italic text-white/40 mb-1">Image URL...</label>
                      <input
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        required
                        className="w-full bg-white/10 rounded h-8 px-3 text-[10px] text-white outline-none focus:border-[var(--color-saki-accent)] transition-colors border border-transparent"
                        placeholder="https://..."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] italic text-white/40 mb-1">Post Title...</label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full bg-white/10 rounded h-8 px-3 text-[10px] text-white outline-none focus:border-[var(--color-saki-accent)] transition-colors border border-transparent"
                        placeholder="e.g. Winter Blend"
                      />
                    </div>

                    <div>
                      <select
                        value={sectionTag}
                        onChange={(e) => setSectionTag(e.target.value as SectionTag)}
                        className="w-full bg-[#D9534F]/20 border border-[#D9534F]/30 rounded h-8 px-3 text-[10px] text-[#D9534F] font-bold outline-none appearance-none"
                      >
                        <option value="Hero">Select Tag: Hero</option>
                        <option value="SplitSection">Select Tag: SplitSection</option>
                        <option value="ExpertTeam">Select Tag: ExpertTeam</option>
                        <option value="BentoGrid">Select Tag: BentoGrid</option>
                      </select>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[var(--color-saki-accent)] text-white h-8 rounded flex items-center justify-center text-[10px] font-bold uppercase tracking-widest opacity-80 hover:opacity-100 transition-opacity"
                    >
                      Update State
                    </button>
                  </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
