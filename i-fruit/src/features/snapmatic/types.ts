export interface Post {
  id: string;
  author: string;
  avatar: string;
  image: string;
  caption: string;
  likes: number;
  comments: Comment[];
  location?: string;
  timestamp: string;
}

export interface Comment {
  id: string;
  author: string;
  text: string;
}

export interface Story {
  id: string;
  author: string;
  avatar: string;
  expiresAt: number;
  viewed: boolean;
}

