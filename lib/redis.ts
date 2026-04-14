import { nanoid } from "nanoid";

// Key prefixes
const KEYS = {
  EPISODES: "holdingframe:episodes",
  BOOKS: "holdingframe:books",
  SUBSCRIBERS: "holdingframe:subscribers",
};

// Types
export interface Episode {
  id: string;
  title: string;
  description: string;
  image?: string;
  audioUrl?: string;
  transistorEmbedId?: string;
  publishedAt: string;
  createdAt: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  thumbnail?: string;
  link?: string;
  createdAt: number;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: number;
}

// Check if Redis is properly configured
function isRedisConfigured(): boolean {
  return !!(
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN &&
    !process.env.UPSTASH_REDIS_REST_URL.includes("placeholder") &&
    !process.env.UPSTASH_REDIS_REST_TOKEN.includes("placeholder") &&
    process.env.UPSTASH_REDIS_REST_URL.startsWith("https")
  );
}

// Lazy Redis client factory - only import and instantiate when needed
let redisClient: import("@upstash/redis").Redis | null = null;

async function getRedis(): Promise<import("@upstash/redis").Redis> {
  if (redisClient) return redisClient;
  
  if (!isRedisConfigured()) {
    throw new Error("Redis not configured. Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in .env.local");
  }
  
  const { Redis } = await import("@upstash/redis");
  redisClient = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });
  return redisClient;
}

// Episode operations
export async function getAllEpisodes(): Promise<Episode[]> {
  if (!isRedisConfigured()) return [];
  try {
    const client = await getRedis();
    const data = await client.lrange(KEYS.EPISODES, 0, -1);
    return data.map((item) => JSON.parse(item as string)) as Episode[];
  } catch {
    return [];
  }
}

export async function getEpisode(id: string): Promise<Episode | null> {
  const episodes = await getAllEpisodes();
  return episodes.find((ep) => ep.id === id) || null;
}

export async function addEpisode(episode: Omit<Episode, "id" | "createdAt">): Promise<Episode> {
  const newEpisode: Episode = {
    ...episode,
    id: nanoid(10),
    createdAt: Date.now(),
  };
  const client = await getRedis();
  await client.lpush(KEYS.EPISODES, JSON.stringify(newEpisode));
  return newEpisode;
}

export async function deleteEpisode(id: string): Promise<void> {
  const episodes = await getAllEpisodes();
  const filtered = episodes.filter((ep) => ep.id !== id);
  const client = await getRedis();
  await client.del(KEYS.EPISODES);
  for (const ep of filtered.reverse()) {
    await client.lpush(KEYS.EPISODES, JSON.stringify(ep));
  }
}

// Book operations
export async function getAllBooks(): Promise<Book[]> {
  if (!isRedisConfigured()) return [];
  try {
    const client = await getRedis();
    const data = await client.lrange(KEYS.BOOKS, 0, -1);
    return data.map((item) => JSON.parse(item as string)) as Book[];
  } catch {
    return [];
  }
}

export async function addBook(book: Omit<Book, "id" | "createdAt">): Promise<Book> {
  const newBook: Book = {
    ...book,
    id: nanoid(10),
    createdAt: Date.now(),
  };
  const client = await getRedis();
  await client.lpush(KEYS.BOOKS, JSON.stringify(newBook));
  return newBook;
}

export async function deleteBook(id: string): Promise<void> {
  const books = await getAllBooks();
  const filtered = books.filter((b) => b.id !== id);
  const client = await getRedis();
  await client.del(KEYS.BOOKS);
  for (const book of filtered.reverse()) {
    await client.lpush(KEYS.BOOKS, JSON.stringify(book));
  }
}

// Subscriber operations
export async function addSubscriber(email: string): Promise<Subscriber | null> {
  const subscribers = await getAllSubscribers();
  if (subscribers.find((s) => s.email === email)) {
    return null;
  }
  
  const subscriber: Subscriber = {
    id: nanoid(10),
    email,
    subscribedAt: Date.now(),
  };
  const client = await getRedis();
  await client.lpush(KEYS.SUBSCRIBERS, JSON.stringify(subscriber));
  return subscriber;
}

export async function getAllSubscribers(): Promise<Subscriber[]> {
  if (!isRedisConfigured()) return [];
  try {
    const client = await getRedis();
    const data = await client.lrange(KEYS.SUBSCRIBERS, 0, -1);
    return data.map((item) => JSON.parse(item as string)) as Subscriber[];
  } catch {
    return [];
  }
}