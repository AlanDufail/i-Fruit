"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { StoryBar } from "./components/StoryBar";
import { PostCard } from "./components/PostCard";
import { generateFeed, generateStories } from "./lib/generatedFeed";

export default function SnapmaticApp() {
  // Seed basé sur la date → feed stable par jour
  const seed = useMemo(() => new Date().toDateString().split("").reduce((a, c) => a + c.charCodeAt(0), 0), []);
  const posts = useMemo(() => generateFeed(seed), [seed]);
  const stories = useMemo(() => generateStories(seed), [seed]);
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="h-full">
      <StoryBar stories={stories} />
      <div className="space-y-4 px-3 py-2">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            liked={likedPosts.has(post.id)}
            onLike={() => toggleLike(post.id)}
          />
        ))}
      </div>
    </div>
  );
}