"use client";

import { motion } from "framer-motion";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
  liked: boolean;
  onLike: () => void;
}

export function PostCard({ post, liked, onLike }: PostCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-900 rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-2 p-3">
        <img src={post.avatar} alt={post.author} className="w-8 h-8 rounded-full" />
        <div className="flex-1">
          <p className="text-white text-sm font-medium">{post.author}</p>
          {post.location && (
            <p className="text-zinc-400 text-xs">📍 {post.location}</p>
          )}
        </div>
      </div>

      {/* Image */}
      <img
        src={post.image}
        alt={post.caption}
        className="w-full aspect-[4/5] object-cover"
        loading="lazy"
      />

      {/* Actions */}
      <div className="flex items-center gap-4 p-3">
        <button
          onClick={onLike}
          aria-label={liked ? "Retirer le like" : "Aimer"}
          className={`text-2xl transition-transform active:scale-125 ${liked ? "text-red-500" : "text-white"}`}
        >
          {liked ? "❤️" : "🤍"}
        </button>
        <button aria-label="Commenter" className="text-2xl">💬</button>
        <button aria-label="Partager" className="text-2xl">📤</button>
        <span className="ml-auto text-white text-sm font-medium">
          {post.likes + (liked ? 1 : 0)}
        </span>
      </div>

      {/* Caption */}
      <div className="px-3 pb-3">
        <p className="text-white text-sm">
          <span className="font-semibold">{post.author}</span> {post.caption}
        </p>
        {post.comments.length > 0 && (
          <p className="text-zinc-400 text-xs mt-1">
            Voir les {post.comments.length} commentaires
          </p>
        )}
      </div>
    </motion.article>
  );
}