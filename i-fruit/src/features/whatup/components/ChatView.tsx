"use client";

import { useState, useRef, useEffect } from "react";
import type { Conversation, Message } from "../types";
import { getRandomReply } from "../lib/generateConversations";
import { MessageBubble } from "./MessageBubble";

interface ChatViewProps {
  conversation: Conversation;
  onBack: () => void;
  onSend: (convId: string, message: Message) => void;
}

export function ChatView({ conversation, onBack, onSend }: ChatViewProps) {
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const { contact, messages } = conversation;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const msg: Message = {
      id: `msg-${Date.now()}`,
      sender: "me",
      text: input.trim(),
      timestamp: new Date().toISOString(),
      type: "text",
    };
    onSend(conversation.id, msg);
    setInput("");

    // Simuler une réponse après 1-3s
    const delay = 1000 + Math.random() * 2000;
    setTimeout(() => {
      const reply: Message = {
        id: `msg-reply-${Date.now()}`,
        sender: "them",
        text: getRandomReply(contact.id),
        timestamp: new Date().toISOString(),
        type: "text",
      };
      onSend(conversation.id, reply);
    }, delay);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 p-3 border-b border-zinc-800">
        <button
          onClick={onBack}
          aria-label="Retour"
          className="text-blue-400 text-lg active:opacity-60"
        >
          ←
        </button>
        <img src={contact.avatar} alt={contact.name} className="w-9 h-9 rounded-full" />
        <div className="flex-1">
          <p className="text-white text-sm font-medium">{contact.name}</p>
          <p className="text-green-400 text-xs">{contact.online ? "en ligne" : contact.lastSeen}</p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {conversation.isTyping && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.15s]" />
                <span className="w-2 h-2 bg-zinc-500 rounded-full animate-bounce [animation-delay:0.3s]" />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 p-3 border-t border-zinc-800">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Message…"
          aria-label="Écrire un message"
          className="flex-1 bg-zinc-800 text-white text-sm rounded-full px-4 py-2 outline-none placeholder:text-zinc-500"
        />
        <button
          onClick={handleSend}
          aria-label="Envoyer"
          className="w-9 h-9 bg-green-600 rounded-full flex items-center justify-center text-white active:scale-95 transition-transform"
        >
          ↑
        </button>
      </div>
    </div>
  );
}