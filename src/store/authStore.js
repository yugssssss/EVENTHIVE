// store/authStore.js
import { create } from 'zustand';

const useAuthStore = create((set) => ({
  isLoggedIn: false,
  userId: null,
  login: (id, password) => {
    // Simulate auth (you can replace with DB/API call)
    if (id === 'test123' && password === 'hello123') {
      set({ isLoggedIn: true, userId: id });
      return true;
    }
    return false;
  },
  logout: () => set({ isLoggedIn: false, userId: null }),
}));

export default useAuthStore;
 