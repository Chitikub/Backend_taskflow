import { create } from "zustand";
import api from "../api/axios";

export const useAuthStore = create((set) => ({
  authUser: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,

  login: async (credentials) => {
    set({ loading: true, error: null });
    try {
      const res = await api.post("/auth/login", credentials);
      localStorage.setItem("token", res.data.token);
      set({ token: res.data.token, loading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "Email หรือ Password ผิดพลาด",
        loading: false,
      });
      return false;
    }
  },

  register: async (data) => {
    set({ loading: true, error: null });
    try {
      await api.post("/auth/register", data);
      set({ loading: false });
      return true;
    } catch (err) {
      set({
        error: err.response?.data?.message || "สมัครสมาชิกไม่สำเร็จ",
        loading: false,
      });
      return false;
    }
  },

  fetchMe: async () => {
    try {
      const res = await api.get("/auth/me");
      set({ authUser: res.data });
    } catch (err) {
      set({ authUser: null, token: null });
      localStorage.removeItem("token");
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ authUser: null, token: null });
  },
}));
