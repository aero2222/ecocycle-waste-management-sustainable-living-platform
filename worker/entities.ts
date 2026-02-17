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
    likes: 0
  };
  // Seed data for demo purposes
  static seedData: RecyclingCard[] = [
    {
      id: "rc-1",
      title: "Plastic Bottle Planter",
      description: "Turn old soda bottles into cute self-watering planters for your herbs.",
      imageUrl: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Gardening",
      materials: ["Plastic Bottle", "String", "Soil"],
      likes: 124
    },
    {
      id: "rc-2",
      title: "Cardboard Cat House",
      description: "Build a multi-story fortress for your feline friend using delivery boxes.",
      imageUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Medium",
      category: "Pets",
      materials: ["Cardboard", "Glue", "Paint"],
      likes: 89
    },
    {
      id: "rc-3",
      title: "Glass Jar Lanterns",
      description: "Create magical lighting for your patio using recycled glass jars.",
      imageUrl: "https://images.unsplash.com/photo-1542665174-31db64d7e0e4?q=80&w=1000&auto=format&fit=crop",
      difficulty: "Easy",
      category: "Decor",
      materials: ["Glass Jar", "Wire", "Candle"],
      likes: 256
    }
  ];
}