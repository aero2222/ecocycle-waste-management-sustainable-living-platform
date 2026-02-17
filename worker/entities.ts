/**
 * Minimal real-world demo: One Durable Object instance per entity (User, ChatBoard), with Indexes for listing.
 */
import { IndexedEntity, Entity } from "./core-utils";
import type { User, Chat, ChatMessage } from "@shared/types";
import { MOCK_CHAT_MESSAGES, MOCK_CHATS, MOCK_USERS } from "@shared/mock-data";
// USER ENTITY: one DO instance per user
export class UserEntity extends IndexedEntity<User> {
  static readonly entityName = "user";
  static readonly indexName = "users";
  static readonly initialState: User = { id: "", name: "" };
  static seedData = MOCK_USERS;
}
// CHAT BOARD ENTITY: one DO instance per chat board, stores its own messages
export type ChatBoardState = Chat & { messages: ChatMessage[] };
const SEED_CHAT_BOARDS: ChatBoardState[] = MOCK_CHATS.map(c => ({
  ...c,
  messages: MOCK_CHAT_MESSAGES.filter(m => m.chatId === c.id),
}));
export class ChatBoardEntity extends IndexedEntity<ChatBoardState> {
  static readonly entityName = "chat";
  static readonly indexName = "chats";
  static readonly initialState: ChatBoardState = { id: "", title: "", messages: [] };
  static seedData = SEED_CHAT_BOARDS;
  async listMessages(): Promise<ChatMessage[]> {
    const { messages } = await this.getState();
    return messages;
  }
  async sendMessage(userId: string, text: string): Promise<ChatMessage> {
    const msg: ChatMessage = { id: crypto.randomUUID(), chatId: this.id, userId, text, ts: Date.now() };
    await this.mutate(s => ({ ...s, messages: [...s.messages, msg] }));
    return msg;
  }
}
// GLOBAL SETTINGS ENTITY: Singleton for site-wide configuration
export interface GlobalSettings {
  siteName: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl?: string;
}
export class GlobalSettingsEntity extends Entity<GlobalSettings> {
  static readonly entityName = "global-settings";
  static readonly initialState: GlobalSettings = {
    siteName: "EcoCycle",
    heroTitle: "Reimagine Waste, Inspire Life",
    heroSubtitle: "Join the movement to transform everyday waste into extraordinary creations. Track your impact, find inspiration, and build a sustainable future.",
    primaryColor: "#3E6B45",
    secondaryColor: "#E9E1CC"
  };
}
// RECYCLING CARD ENTITY: Content for the inspiration hub
export interface RecyclingCard {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  materials: string[];
  likes: number;
  timeMinutes: number;
}
export class RecyclingCardEntity extends IndexedEntity<RecyclingCard> {
  static readonly entityName = "recycling-card";
  static readonly indexName = "recycling-cards";
  static readonly initialState: RecyclingCard = {
    id: "",
    title: "",
    description: "",
    imageUrl: "",
    difficulty: "Easy",
    category: "General",
    materials: [],
    likes: 0,
    timeMinutes: 0
  };
  // Seed data for demo purposes
  static seedData: RecyclingCard[] = [
    {
      id: "rc-1",
      title: "Plastic Bottle Planter",
      description: "Turn old soda bottles into cute self-watering planters for your herbs. Perfect for small apartments.",
      imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Gardening",
      materials: ["Plastic Bottle", "String", "Soil"],
      likes: 124,
      timeMinutes: 30
    },
    {
      id: "rc-2",
      title: "Cardboard Cat House",
      description: "Build a multi-story fortress for your feline friend using delivery boxes. Customizable and fun!",
      imageUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Pets",
      materials: ["Cardboard", "Glue", "Paint"],
      likes: 89,
      timeMinutes: 120
    },
    {
      id: "rc-3",
      title: "Glass Jar Lanterns",
      description: "Create magical lighting for your patio using recycled glass jars and wire handles.",
      imageUrl: "https://images.unsplash.com/photo-1542665174-31db64d7e0e4?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Decor",
      materials: ["Glass Jar", "Wire", "Candle"],
      likes: 256,
      timeMinutes: 45
    },
    {
      id: "rc-4",
      title: "Denim Tote Bag",
      description: "Upcycle your old jeans into a sturdy and stylish tote bag for grocery shopping.",
      imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Fashion",
      materials: ["Old Jeans", "Thread", "Scissors"],
      likes: 312,
      timeMinutes: 90
    },
    {
      id: "rc-5",
      title: "Tin Can Pencil Holder",
      description: "Organize your desk with these colorful, painted tin can holders.",
      imageUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Organization",
      materials: ["Tin Can", "Paint", "Washi Tape"],
      likes: 150,
      timeMinutes: 20
    },
    {
      id: "rc-6",
      title: "Pallet Wood Coffee Table",
      description: "A rustic coffee table made from reclaimed shipping pallets. Requires basic woodworking skills.",
      imageUrl: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Hard",
      category: "Furniture",
      materials: ["Pallet Wood", "Nails", "Varnish"],
      likes: 540,
      timeMinutes: 240
    },
    {
      id: "rc-7",
      title: "Egg Carton Seed Starters",
      description: "Biodegradable seed starters made from paper egg cartons. Plant directly into the ground!",
      imageUrl: "https://images.unsplash.com/photo-1592419044706-39796d40f98c?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Gardening",
      materials: ["Egg Carton", "Soil", "Seeds"],
      likes: 98,
      timeMinutes: 15
    },
    {
      id: "rc-8",
      title: "Wine Cork Bath Mat",
      description: "A soft, eco-friendly bath mat made from collected wine corks.",
      imageUrl: "https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Decor",
      materials: ["Wine Corks", "Hot Glue", "Shelf Liner"],
      likes: 210,
      timeMinutes: 60
    }
  ];
}
// SCAN HISTORY ENTITY: Stores user scan results
export interface ScanResult {
  id: string;
  userId: string;
  imageUrl?: string;
  detectedItem: string;
  category: 'Recyclable' | 'Compostable' | 'Trash' | 'Hazardous';
  confidence: number;
  timestamp: number;
  disposalMethod: string;
}
export class ScanHistoryEntity extends IndexedEntity<ScanResult> {
  static readonly entityName = "scan-history";
  static readonly indexName = "scan-histories";
  static readonly initialState: ScanResult = {
    id: "",
    userId: "",
    detectedItem: "",
    category: "Trash",
    confidence: 0,
    timestamp: 0,
    disposalMethod: ""
  };
}
// FORUM POST ENTITY
export interface ForumPost {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  category: string;
  tags: string[];
  upvotes: number;
  views: number;
  replyCount: number;
  createdAt: number;
}
export class ForumPostEntity extends IndexedEntity<ForumPost> {
  static readonly entityName = "forum-post";
  static readonly indexName = "forum-posts";
  static readonly initialState: ForumPost = {
    id: "",
    title: "",
    content: "",
    authorId: "",
    authorName: "",
    category: "General",
    tags: [],
    upvotes: 0,
    views: 0,
    replyCount: 0,
    createdAt: 0
  };
  static seedData: ForumPost[] = [
    {
      id: "fp-1",
      title: "Best way to clean peanut butter jars?",
      content: "I always struggle to get the last bit of peanut butter out before recycling. Any tips? I feel like I waste so much water scrubbing them.",
      authorId: "u1",
      authorName: "EcoWarrior99",
      category: "Tips & Tricks",
      tags: ["recycling", "cleaning", "kitchen"],
      upvotes: 15,
      views: 120,
      replyCount: 3,
      createdAt: Date.now() - 86400000 * 2 // 2 days ago
    },
    {
      id: "fp-2",
      title: "Community Cleanup this Saturday!",
      content: "Hey everyone! We're organizing a cleanup at Central Park this Saturday at 10 AM. Bags and gloves provided. Who's in?",
      authorId: "u2",
      authorName: "GreenCommunity",
      category: "Local Events",
      tags: ["event", "cleanup", "volunteer"],
      upvotes: 42,
      views: 300,
      replyCount: 12,
      createdAt: Date.now() - 86400000 // 1 day ago
    },
    {
      id: "fp-3",
      title: "My first upcycled chair project",
      content: "Found this old wooden chair on the curb. Sanded it down, painted it sage green, and reupholstered the seat with old denim. Check it out!",
      authorId: "u3",
      authorName: "CraftyCat",
      category: "Upcycling Projects",
      tags: ["furniture", "diy", "upcycling"],
      upvotes: 89,
      views: 560,
      replyCount: 8,
      createdAt: Date.now() - 3600000 * 5 // 5 hours ago
    }
  ];
}
// FORUM COMMENT ENTITY
export interface ForumComment {
  id: string;
  postId: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: number;
}
// We'll store comments in a separate entity per post to avoid huge documents, 
// OR we could store them inside the post if we expect few comments.
// For scalability, let's use a separate entity but indexed by postId.
// Actually, for this demo, let's store comments INSIDE the ForumPostEntity to keep it simple and consistent with ChatBoardEntity pattern,
// BUT the prompt asked for `ForumCommentEntity`. Let's follow the prompt but maybe link them.
// Wait, the prompt says "Add ForumCommentEntity with fields: postId, content, authorId".
// Let's make it an IndexedEntity so we can list them by ID, but we really want to list by PostID.
// Since our simple Index system lists ALL IDs, we'll need a way to filter or use a composite key.
// For simplicity in this template: We will use a "ForumThread" entity that holds comments, similar to ChatBoard.
// BUT to strictly follow "Add ForumCommentEntity", let's do that.
// We will implement a simple "list all comments" and filter in memory for the demo, or use a prefix key strategy if we were advanced.
// Given the constraints, let's stick to the ChatBoard pattern where the Post holds the comments for performance/simplicity in this specific architecture.
// HOWEVER, I must follow the prompt.
// Compromise: ForumCommentEntity exists, but we might not use it for the main retrieval if it's inefficient.
// Actually, let's just use a simple index for comments and filter. It's a demo.
export class ForumCommentEntity extends IndexedEntity<ForumComment> {
  static readonly entityName = "forum-comment";
  static readonly indexName = "forum-comments";
  static readonly initialState: ForumComment = {
    id: "",
    postId: "",
    content: "",
    authorId: "",
    authorName: "",
    createdAt: 0
  };
}