import { Lesson } from "@/types/lesson";
import api from "@/utils/axios";

export const lessonService = {
  // 🔹 Barcha darslarni olish
  async getAll(): Promise<Lesson[]> {
    const res = await api.get<Lesson[]>("/lessons");
    return res.data;
  },

  // 🔹 Bitta darsni ID bo‘yicha olish
  async getById(id: string): Promise<Lesson> {
    const res = await api.get<Lesson>(`/lessons/${id}`);
    return res.data;
  },

  // 🔹 Guruh bo‘yicha darslarni olish (qo‘shimcha endpoint)
  async getByGroupId(groupId: string): Promise<Lesson[]> {
    const res = await api.get<Lesson[]>(`/lessons?groupId=${groupId}`);
    return res.data;
  },

  // 🔹 Yangi dars yaratish
  async create(data: {
    groupId: string;
    teacherId: string;
    lessonNumber: number;
    startDate: string;
    endDate: string;
  }) {
    const res = await api.post("/lessons", data);
    return res.data;
  },

  // 🔹 Darsni tahrirlash
  async update(
    id: string,
    data: Partial<{
      lesson: string;
      day: string;
      time: string;
      groupId: string;
    }>
  ): Promise<Lesson> {
    const res = await api.put<Lesson>(`/lessons/${id}`, data);
    return res.data;
  },

  // 🔹 Darsni o‘chirish
  async delete(id: string) {
    const res = await api.delete(`/lessons/${id}`);
    return res.data;
  },
};
