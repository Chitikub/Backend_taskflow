import { create } from "zustand";
import api from "../api/axios";

export const useTaskStore = create((set, get) => ({
  tasks: [],
  currentTask: null,
  loading: false,
  error: null,

  fetchTasks: async () => {
    set({ loading: true, error: null });
    try {
      const res = await api.get("/tasks");
      set({ tasks: res.data, loading: false });
    } catch (err) {
      set({ error: "ไม่สามารถโหลดรายการงานได้", loading: false });
    }
  },

  fetchTaskById: async (id) => {
    set({ loading: true, currentTask: null });
    try {
      const res = await api.get(`/tasks/${id}`);
      set({ currentTask: res.data, loading: false });
    } catch (err) {
      set({ error: "ไม่พบงานที่คุณต้องการ", loading: false });
    }
  },

  createTask: async (taskData) => {
    set({ loading: true });
    try {
      const res = await api.post("/tasks", taskData);
      set({ tasks: [...get().tasks, res.data], loading: false });
      return true;
    } catch (err) {
      set({ error: err.message, loading: false });
      return false;
    }
  },

  updateTask: async (id, updatedData) => {
    set({ loading: true });
    try {
      const res = await api.put(`/tasks/${id}`, updatedData);
      set({
        tasks: get().tasks.map((t) => (t._id === id ? res.data : t)),
        currentTask: res.data,
        loading: false,
      });
      return true;
    } catch (err) {
      set({ error: err.message, loading: false });
      return false;
    }
  },

  deleteTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set({ tasks: get().tasks.filter((t) => t._id !== id) });
      return true;
    } catch (err) {
      set({ error: err.message });
      return false;
    }
  },
}));
