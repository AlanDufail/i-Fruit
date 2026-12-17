"use client";

import { motion } from "framer-motion";
import type { Conversation } from "../types";

interface ChatListProps {
  conversations: Conversation[];
  onSelect: (id: string) => void;
}

export function ChatList({ conversations, onSelect }: ChatListProps) {
  return (
    <div className="divide-y divide-zinc-800">
      {conversations.map((conv, i) => (
        <motion.button
          key={conv.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          onClick={() => onSelect(conv.id)}
          className="w-full flex items-center gap-3 p-3 active:bg-zinc-800/50 text-left"
          aria-label={`Conversation avec ${conv.contact.name}`}
        >
          <div className="relative">
            <img
              src={conv.contact.avatar}
              alt={conv.contact.name}
              className="w-12 h-12 rounded-full"
            />
            {conv.contact.online && (
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-950" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-center">
              <span className="text-white font-medium text-sm">{conv.contact.name}</span>
              <span className="text-zinc-500 text-xs">
                {new Date(conv.messages[conv.messages.length - 1]?.timestamp ?? Date.now()).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
            <p className="text-zinc-400 text-xs truncate">
              {conv.isTyping ? (
                <span className="text-green-400 italic">est en train d'écrire…</span>
              ) : (
                conv.messages[conv.messages.length - 1]?.text
              )}
            </p>
          </div>
          {conv.unread > 0 && (
            <span className="w-5 h-5 bg-green-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold">
              {conv.unread}
            </span>
          )}
        </motion.button>
      ))}
    </div>
  );
}