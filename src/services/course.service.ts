// /services/course.service.ts
import api from "@/utils/axios";

export const courseService = {
  // Barcha kurslarni olish
  async getAll() {
    const res = await api.get("/courses"); // backend endpoint /courses bo‘lishi kerak
    return res.data;
  },

  // Bitta kursni ID bo‘yicha olish
  async getById(id: string) {
    const res = await api.get(`/courses/${id}`);
    return res.data;
  },

  // Yangi kurs yaratish
  async create(data: {
    name: string;
    price: number;
    published?: boolean;
    durationMont?: number;
    weekDays?: number[];
    durationMinut: number;
    image?: string;
  }) {
    const res = await api.post("/courses", data);
    return res.data;
  },

  // Kursni yangilash
  async update(id: string, data: {
    name?: string;
    price?: number;
    published?: boolean;
    durationMont?: number;
    weekDays?: number[];
    durationMinut?: number;
    image?: string;
  }) {
    const res = await api.put(`/courses/${id}`, data);
    return res.data;
  },

  // Kursni o‘chirish
  async delete(id: string) {
    const res = await api.delete(`/courses/${id}`);
    return res.data;
  }
};
