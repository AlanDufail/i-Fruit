"use client";

import { useMemo, useState, useCallback } from "react";
import type { Conversation, Message } from "./types";
import { generateConversations } from "./lib/generateConversations";
import { ChatList } from "./components/ChatList";
import { ChatView } from "./components/ChatView";

export default function WhatUpApp() {
  const seed = useMemo(
    () => new Date().toDateString().split("").reduce((a, c) => a + c.charCodeAt(0), 0),
    []
  );
  const [conversations, setConversations] = useState<Conversation[]>(() =>
    generateConversations(seed)
  );
  const [activeConvId, setActiveConvId] = useState<string | null>(null);

  const handleSend = useCallback((convId: string, message: Message) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? {
              ...c,
              messages: [...c.messages, message],
              unread: message.sender === "them" ? c.unread + 1 : 0,
            }
          : c
      )
    );
  }, []);

  const activeConv = conversations.find((c) => c.id === activeConvId);

  if (activeConv) {
    return (
      <ChatView
        conversation={activeConv}
        onBack={() => setActiveConvId(null)}
        onSend={handleSend}
      />
    );
  }

  return (
    <div className="h-full">
      <div className="p-3 border-b border-zinc-800">
        <h1 className="text-white text-lg font-semibold">WhatUp</h1>
      </div>
      <ChatList
        conversations={conversations}
        onSelect={(id) => {
          setActiveConvId(id);
          // Reset unread
          setConversations((prev) =>
            prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
          );
        }}
      />
    </div>
  );
}