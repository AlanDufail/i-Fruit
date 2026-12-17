import type { Conversation, Message, Contact } from "../types";

function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x5d3253f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 16), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CONTACTS: Contact[] = [
  { id: "lucia", name: "Lucia", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Lucia", lastSeen: "en ligne", online: true },
  { id: "jason", name: "Jason", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Jason", lastSeen: "il y a 5 min", online: false },
  { id: "lester", name: "Lester", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Lester", lastSeen: "il y a 1 h", online: false },
  { id: "cathy", name: "Cathy", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Cathy", lastSeen: "en ligne", online: true },
  { id: "tala", name: "Tala", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Tala", lastSeen: "il y a 2 h", online: false },
];

const REPLIES: Record<string, string[]> = {
  lucia: [
    "T'es où exactement ?",
    "J'arrive dans 10 min",
    "Envoie-moi ta position 📍",
    "OK on se retrouve au pont",
    "Tu viens ou pas ?",
    "Là c'est fou ici 🌅",
  ],
  jason: [
    "Bro t'as vu le deal ?",
    "On y va ce soir",
    "J'ai besoin d'un pilote",
    "T'es dispo ?",
    "Le plan est simple",
  ],
  lester: [
    "Écoute, j'ai une proposition",
    "C'est risqué mais le gain est énorme",
    "On se voit à l'hôtel ce soir",
    "Ne parle à personne de ça",
    "Je m'occupe de la logistique",
  ],
  cathy: [
    "Tu m'as vu hier soir ? 😂",
    "C'était le pire concert de ma vie",
    "On refait ça samedi ?",
    "T'es toujours dispo ?",
    "Envoie-moi la photo !",
  ],
  tala: [
    "Le job est fait",
    "L'argent est sur le compte",
    "On se repose 24h",
    "Ne me contacte pas avant demain",
    "Tout est clean",
  ],
};

const LOCATIONS = [
  { name: "Vice Beach", lat: 34.05, lng: -118.24 },
  { name: "Del Perro Fierro", lat: 34.06, lng: -118.23 },
  { name: "Grappa Valley", lat: 34.04, lng: -118.25 },
  { name: "Chum Cove", lat: 34.07, lng: -118.22 },
];

function generateMessages(rand: () => number, contactId: string, count: number): Message[] {
  const replies = REPLIES[contactId] ?? ["Salut", "T'as du temps ?", "On se voit ?"];
  return Array.from({ length: count }, (_, i) => {
    const isMe = rand() > 0.5;
    const isLocation = !isMe && rand() > 0.8;
    return {
      id: `msg-${contactId}-${i}`,
      sender: isMe ? "me" : "them",
      text: isLocation ? "📍 Position partagée" : replies[Math.floor(rand() * replies.length)],
      timestamp: new Date(Date.now() - (count - i) * 300_000).toISOString(),
      type: isLocation ? "location" : "text",
      location: isLocation ? LOCATIONS[Math.floor(rand() * LOCATIONS.length)] : undefined,
    };
  });
}

export function generateConversations(seed: number): Conversation[] {
  const rand = mulberry32(seed);
  return CONTACTS.map((contact, i) => ({
    id: `conv-${contact.id}`,
    contact,
    messages: generateMessages(rand, contact.id, Math.floor(rand() * 8) + 3),
    unread: rand() > 0.6 ? Math.floor(rand() * 3) + 1 : 0,
    isTyping: false,
  }));
}

export function getRandomReply(contactId: string): string {
  const replies = REPLIES[contactId] ?? ["OK", "Bien", "On verra"];
  return replies[Math.floor(Math.random() * replies.length)];
}