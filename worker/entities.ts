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
    siteName: "EcoLoop",
    heroTitle: "Waste to Wonder",
    heroSubtitle: "Join the EcoLoop movement to transform everyday waste into extraordinary creations. Track your impact, find inspiration, and build a sustainable future.",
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
  // Seed data for demo purposes - Updated with high-quality, insightful content
  static seedData: RecyclingCard[] = [
    {
      id: "rc-1",
      title: "Self-Watering Planter System",
      description: "Transform large plastic bottles into an efficient self-watering system for your indoor garden. This project reduces plastic waste while keeping your plants hydrated for up to two weeks.",
      imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Gardening",
      materials: ["2L Plastic Bottle", "Cotton String", "Potting Soil", "Gravel"],
      likes: 342,
      timeMinutes: 45
    },
    {
      id: "rc-2",
      title: "Eco-Brick Construction",
      description: "Learn how to tightly pack non-recyclable soft plastics into bottles to create 'Eco-Bricks'. These can be used for modular furniture, garden walls, or community building projects.",
      imageUrl: "https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Construction",
      materials: ["Plastic Bottles", "Soft Plastic Waste", "Wooden Dowel"],
      likes: 512,
      timeMinutes: 120
    },
    {
      id: "rc-3",
      title: "Pallet Wood Compost Bin",
      description: "Build a sturdy, aerated compost bin using reclaimed shipping pallets. This project helps you divert organic waste from landfills and creates nutrient-rich soil for your garden.",
      imageUrl: "https://images.unsplash.com/photo-1584473457406-6240486418e9?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Hard",
      category: "Gardening",
      materials: ["4 Wooden Pallets", "Wire Mesh", "Nails/Screws", "Hinges"],
      likes: 890,
      timeMinutes: 240
    },
    {
      id: "rc-4",
      title: "Upcycled Denim Insulation",
      description: "Did you know old jeans make excellent thermal insulation? Learn how to process worn-out denim into effective draft stoppers and wall insulation panels.",
      imageUrl: "https://images.unsplash.com/photo-1582582621959-48d27397dc69?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Home Improvement",
      materials: ["Old Jeans", "Fire Retardant Spray", "Sewing Kit"],
      likes: 215,
      timeMinutes: 90
    },
    {
      id: "rc-5",
      title: "Glass Jar Food Storage",
      description: "Ditch plastic containers by repurposing glass jars. We'll show you how to remove labels cleanly and paint lids for a cohesive, zero-waste pantry aesthetic.",
      imageUrl: "https://images.unsplash.com/photo-1606859191214-25806e8e2423?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Organization",
      materials: ["Glass Jars", "Baking Soda", "Chalkboard Paint"],
      likes: 450,
      timeMinutes: 30
    },
    {
      id: "rc-6",
      title: "Vertical Herb Garden",
      description: "Maximize small spaces by creating a vertical garden using an old shoe organizer or reclaimed gutters. Perfect for growing fresh herbs on a balcony.",
      imageUrl: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Gardening",
      materials: ["Shoe Organizer", "Potting Mix", "Herb Seeds", "Hooks"],
      likes: 678,
      timeMinutes: 60
    },
    {
      id: "rc-7",
      title: "Beeswax Food Wraps",
      description: "Replace single-use plastic wrap with reusable beeswax wraps made from cotton scraps. They are washable, compostable, and keep food fresh longer.",
      imageUrl: "https://images.unsplash.com/photo-1622623006783-22f488497d32?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Kitchen",
      materials: ["Cotton Fabric", "Beeswax Pellets", "Jojoba Oil", "Pine Resin"],
      likes: 560,
      timeMinutes: 45
    },
    {
      id: "rc-8",
      title: "Cardboard Cat Scratcher",
      description: "Cats love cardboard! Create a durable, custom-shaped scratcher by layering strips of corrugated cardboard. Saves your furniture and recycles boxes.",
      imageUrl: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Pets",
      materials: ["Cardboard Boxes", "Non-toxic Glue", "Box Cutter"],
      likes: 320,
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