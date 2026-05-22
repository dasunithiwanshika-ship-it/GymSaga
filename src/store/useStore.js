import { create } from 'zustand';

const API_URL = 'http://localhost:5000/api';

const useStore = create((set, get) => ({
  // --- PLAYER STATE ---
  user: null, // Will load from DB
  selectedCoach: null,
  userGoal: null,
  activeQuests: [],
  
  // Admin state
  adminUsers: [],
  adminFees: [],
  foodDatabase: [],

  // --- ACTIONS ---

  // Initialize the user and quests on load
  initUser: async () => {
    try {
      const res = await fetch(`${API_URL}/users/me`);
      const data = await res.json();
      set({ 
        user: data.user, 
        selectedCoach: data.user.selectedCoach,
        userGoal: data.user.userGoal,
        activeQuests: data.quests || []
      });
    } catch (err) {
      console.error("Failed to load user:", err);
    }
  },

  // Onboard user (set coach and goal)
  onboardUser: async (coach, goal) => {
    try {
      const res = await fetch(`${API_URL}/users/me/onboard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coach, goal })
      });
      const user = await res.json();
      set({ selectedCoach: user.selectedCoach, userGoal: user.userGoal });
    } catch (err) {
      console.error("Failed to save onboarding:", err);
    }
  },

  // Complete a quest
  completeQuest: async (questId) => {
    try {
      const res = await fetch(`${API_URL}/quests/${questId}/complete`, { method: 'POST' });
      if (!res.ok) throw new Error('Quest completion failed');
      const data = await res.json();
      
      set((state) => ({
        user: data.user,
        activeQuests: state.activeQuests.map(q => q._id === data.quest._id ? data.quest : q)
      }));
    } catch (err) {
      console.error("Failed to complete quest:", err);
    }
  },

  // --- ADMIN ACTIONS ---
  loadAdminData: async () => {
    try {
      const [usersRes, feesRes, foodRes] = await Promise.all([
        fetch(`${API_URL}/admin/users`),
        fetch(`${API_URL}/admin/fees`),
        fetch(`${API_URL}/admin/food`)
      ]);
      const adminUsers = await usersRes.json();
      const adminFees = await feesRes.json();
      const foodDatabase = await foodRes.json();
      
      set({ adminUsers, adminFees, foodDatabase });
    } catch (err) {
      console.error("Failed to load admin data:", err);
    }
  }
}));

export default useStore;
