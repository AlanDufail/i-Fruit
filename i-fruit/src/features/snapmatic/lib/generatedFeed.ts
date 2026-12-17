import type { Post, Story } from "../types";

// Seeded random reproductible
function mulberry32(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x5d3253f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 16), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const AUTHORS = ["Lucia", "Jason", "Lester", "Dr. Dre", "Cathy", "Rampage", "Gerald", "Tala"];
const LOCATIONS = ["Vice Beach", "Del Perro Fierro", "Grappa Valley", "Chum Cove", "Paleto Bay"];
const CAPTIONS = [
  "Golden hour hit different in Leonida 🌅",
  "No context. Just vibes.",
  "Weekend plans: none. Mood: 10/10",
  "This city never sleeps and neither do I",
  "Just me and the ocean 🌊",
  "POV: you finally got the keys",
  "The crew > everything",
  "Main character energy ✨",
];

export function generateStories(seed: number): Story[] {
  const rand = mulberry32(seed);
  return AUTHORS.slice(0, 6).map((author, i) => ({
    id: `story-${i}`,
    author,
    avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${author}`,
    expiresAt: Date.now() + (rand() * 24 - 8) * 3600_000,
    viewed: rand() > 0.7,
  }));
}

export function generateFeed(seed: number, count = 10): Post[] {
  const rand = mulberry32(seed);
  return Array.from({ length: count }, (_, i) => ({
    id: `post-${i}`,
    author: AUTHORS[Math.floor(rand() * AUTHORS.length)],
    avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${AUTHORS[i % AUTHORS.length]}`,
    image: `https://picsum.photos/seed/${seed + i}/400/500`,
    caption: CAPTIONS[Math.floor(rand() * CAPTIONS.length)],
    likes: Math.floor(rand() * 500) + 12,
    comments: Array.from({ length: Math.floor(rand() * 3) }, (_, j) => ({
      id: `c-${i}-${j}`,
      author: AUTHORS[Math.floor(rand() * AUTHORS.length)],
      text: ["Fire 🔥", "Where is this??", "No way", "Iconic", "LMAO"][Math.floor(rand() * 5)],
    })),
    location: rand() > 0.5 ? LOCATIONS[Math.floor(rand() * LOCATIONS.length)] : undefined,
    timestamp: new Date(Date.now() - rand() * 72 * 3600_000).toISOString(),
  }));
}