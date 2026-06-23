import { create } from "zustand";
import { persist } from "zustand/middleware";
const useAuthStore = create()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: async (email, _password) => {
        await new Promise((r) => setTimeout(r, 800));
        set({ isAuthenticated: true, user: { name: "Dr. Priya Sharma", email, organization: "City Hospital" } });
        return true;
      },
      register: async (data) => {
        await new Promise((r) => setTimeout(r, 800));
        set({ isAuthenticated: true, user: { name: data.name, email: data.email, organization: data.organization } });
        return true;
      },
      logout: () => set({ isAuthenticated: false, user: null })
    }),
    { name: "medprocure-auth" }
  )
);
export {
  useAuthStore
};
