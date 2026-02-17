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
      const json = await res.json();
      if (json.success) {
        set({ settings: json.data });
      }
    } catch (error) {
      console.error('Failed to fetch settings:', error);
    } finally {
      set({ isLoadingSettings: false });
    }
  },
  user: null, // Start as guest
  setUser: (user) => set({ user }),
}));