import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useLikeStore = create(
  persist(
    (set, get) => ({
      likedEvent: [],

      likeEvent: (event) => {
        const existing = get().likedEvent;
        const alreadyLiked = existing.some(e => e.id === event.id);
        if (!alreadyLiked) {
          set({ likedEvent: [...existing, event] });
        }
      },

      unlikeEvent: (eventId) => {
        set({
          likedEvent: get().likedEvent.filter(e => e.id !== eventId),
        });
      },
    }),
    {
      name: 'liked-events-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ likedEvent: state.likedEvent }),
    }
  )
);
