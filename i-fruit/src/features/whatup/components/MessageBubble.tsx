"use client";

import { motion } from "framer-motion";
import type { Message } from "../types";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isMe = message.sender === "me";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={`flex ${isMe ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm ${
          isMe
            ? "bg-green-700 text-white rounded-br-md"
            : "bg-zinc-800 text-white rounded-bl-md"
        }`}
      >
        {message.type === "location" && message.location ? (
          <div className="space-y-1">
            <p className="text-green-300 text-xs font-medium">📍 {message.location.name}</p>
            <div className="w-40 h-24 bg-zinc-700 rounded-lg flex items-center justify-center text-zinc-400 text-xs">
              Carte
            </div>
          </div>
        ) : (
          <p>{message.text}</p>
        )}
        <span className={`block text-[10px] mt-1 ${isMe ? "text-green-200" : "text-zinc-500"}`}>
          {new Date(message.timestamp).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
          {isMe && " ✓✓"}
        </span>
      </div>
    </motion.div>
  );
}