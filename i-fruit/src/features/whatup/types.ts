export interface Message {
  id: string;
  sender: "me" | "them";
  text: string;
  timestamp: string;
  type: "text" | "location" | "image";
  location?: { name: string; lat: number; lng: number };
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  lastSeen: string;
  online: boolean;
}

export interface Conversation {
  id: string;
  contact: Contact;
  messages: Message[];
  unread: number;
  isTyping: boolean;
}