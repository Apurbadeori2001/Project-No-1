"use client";

import { useStore, Post } from "@/lib/store";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import Image from "next/image";

export function ExpertTeam() {
  const { getShuffledByTag } = useStore();
  const [teamPosts, setTeamPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchTeam = () => {
      const posts = getShuffledByTag("ExpertTeam", 3);
      setTeamPosts(posts);
    };
    fetchTeam();
  }, [getShuffledByTag]);

  return (
    <section className="bg-[var(--color-saki-cream)] text-[var(--color-saki-dark)] py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h2 className="text-5xl md:text-7xl font-light tracking-tighter leading-[0.9] mb-6">
              The Masters Behind the Craft.
            </h2>
            <div className="flex items-center gap-4">
              {/* Overlapping avatars */}
              <div className="flex -space-x-3">
                {teamPosts.map((post, i) => (
                  <div key={`avatar-${post.id}`} className="w-10 h-10 rounded-full border-2 border-[var(--color-saki-cream)] overflow-hidden relative" style={{ zIndex: teamPosts.length - i }}>
                    <Image 
                      src={post.image_url} 
                      alt="Avatar" 
                      fill 
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
              <p className="text-black/60 font-medium">Meet the Saki Artisans</p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
             <button className="text-[var(--color-saki-accent)] border border-[var(--color-saki-accent)] px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-[var(--color-saki-accent)] hover:text-white transition-colors">
                View All Members
             </button>
          </motion.div>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamPosts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative h-[500px] rounded-[24px] overflow-hidden bg-[var(--color-saki-dark)] text-[var(--color-saki-cream)]"
            >
              <Image 
                src={post.image_url}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-saki-accent)]/90 via-transparent to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full flex flex-col items-center text-center translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-xs uppercase tracking-[0.2em] font-bold mb-2 opacity-80 decoration-wavy">
                  {post.title}
                </span>
                <div className="w-12 h-[1px] bg-white/30 group-hover:w-24 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
