"use client";

import { motion } from "framer-motion";
import type { Story } from "../types";

export function StoryBar({ stories }: { stories: Story[] }) {
  return (
    <div className="flex gap-3 overflow-x-auto px-3 py-3 no-scrollbar">
      {stories.map((story) => (
        <motion.button
          key={story.id}
          whileTap={{ scale: 0.9 }}
          className="flex flex-col items-center gap-1 shrink-0"
          aria-label={`Story de ${story.author}`}
        >
          <div
            className={`w-16 h-16 rounded-full p-[2px] ${
              story.viewed ? "bg-zinc-600" : "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500"
            }`}
          >
            <img
              src={story.avatar}
              alt={story.author}
              className="w-full h-full rounded-full border-2 border-zinc-950"
            />
          </div>
          <span className="text-white text-[10px] truncate w-16 text-center">
            {story.author}
          </span>
        </motion.button>
      ))}
    </div>
  );
}