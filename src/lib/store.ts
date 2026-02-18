import { create } from 'zustand';
import { GlobalSettings } from '../../worker/entities';
interface AppState {
  // Theme & CMS Config
  settings: GlobalSettings | null;
  isLoadingSettings: boolean;
  setSettings: (settings: GlobalSettings) => void;
  fetchSettings: () => Promise<void>;
  // User Session (Mock for now)
  user: { id: string; name: string; role: 'user' | 'admin' } | null;
  setUser: (user: { id: string; name: string; role: 'user' | 'admin' } | null) => void;
}
export const useAppStore = create<AppState>((set) => ({
  settings: null,
  isLoadingSettings: false,
  setSettings: (settings) => set({ settings }),
  fetchSettings: async () => {
    set({ isLoadingSettings: true });
    try {
      const res = await fetch('/api/settings');
      if (!res.ok) {
        throw new Error(`Failed to fetch settings: ${res.status}`);
      }
      const json = await res.json();
      if (json.success) {
        set({ settings: json.data });
      } else {
        console.warn('Settings API returned success: false', json);
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
      // Fallback to defaults if API fails
      set({
        settings: {
          siteName: "EcoLoop",
          heroTitle: "Waste to Wonder",
          heroSubtitle: "Join the EcoLoop movement to transform everyday waste into extraordinary creations. Track your impact, find inspiration, and build a sustainable future.",
          primaryColor: "#3E6B45",
          secondaryColor: "#E9E1CC"
        }
      });
    } finally {
      set({ isLoadingSettings: false });
    }
  },
  user: null, // Start as guest
  setUser: (user) => set({ user }),
}));