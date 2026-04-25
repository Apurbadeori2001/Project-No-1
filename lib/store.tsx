"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type SectionTag = "Hero" | "SplitSection" | "ExpertTeam" | "BentoGrid" | "Philosophy";

export interface Post {
  id: string;
  image_url: string;
  title: string;
  section_tag: SectionTag;
}

const defaultPosts: Post[] = [
  // Hero
  { id: "h1", image_url: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2000&auto=format&fit=crop", title: "Inspired by Tradition", section_tag: "Hero" },
  { id: "h2", image_url: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2000&auto=format&fit=crop", title: "Crafted with Care", section_tag: "Hero" },
  // Split Section
  { id: "s1", image_url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1000&auto=format&fit=crop", title: "Redefining Coffee", section_tag: "SplitSection" },
  { id: "s2", image_url: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=1000&auto=format&fit=crop", title: "Modern Rituals", section_tag: "SplitSection" },
  // Expert Team
  { id: "e1", image_url: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=500&auto=format&fit=crop", title: "Master Roaster", section_tag: "ExpertTeam" },
  { id: "e2", image_url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=500&auto=format&fit=crop", title: "Head Barista", section_tag: "ExpertTeam" },
  { id: "e3", image_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=500&auto=format&fit=crop", title: "Quality Lead", section_tag: "ExpertTeam" },
  { id: "e4", image_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=500&auto=format&fit=crop", title: "Sourcing Director", section_tag: "ExpertTeam" },
  // Bento Grid
  { id: "bg1", image_url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop", title: "Our Process", section_tag: "BentoGrid" },
  { id: "bg2", image_url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop", title: "The Farm", section_tag: "BentoGrid" },
  { id: "bg3", image_url: "https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=800&auto=format&fit=crop", title: "The Cup", section_tag: "BentoGrid" },
];

interface StoreContextType {
  posts: Post[];
  addPost: (post: Omit<Post, "id">) => void;
  getShuffledByTag: (tag: SectionTag, limit?: number) => Post[];
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isAdminAuthenticated: boolean;
  setIsAdminAuthenticated: (auth: boolean) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<Post[]>(defaultPosts);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  const addPost = React.useCallback((newPost: Omit<Post, "id">) => {
    const post: Post = { ...newPost, id: Math.random().toString(36).substring(7) };
    setPosts((prev) => [...prev, post]);
  }, []);

  const getShuffledByTag = React.useCallback((tag: SectionTag, limit?: number) => {
    const filtered = posts.filter((p) => p.section_tag === tag);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return limit ? shuffled.slice(0, limit) : shuffled;
  }, [posts]);

  return (
    <StoreContext.Provider value={{ 
      posts, 
      addPost, 
      getShuffledByTag,
      isAdminOpen,
      setIsAdminOpen,
      isAdminAuthenticated,
      setIsAdminAuthenticated
    }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return context;
}
