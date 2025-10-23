import { Group } from "@/types/group";
import api from "@/utils/axios";

export const groupService = {
  // 🔹 Barcha guruhlarni olish
  async getAll() : Promise<Group[]> {
    const res = await api.get<Group[]>("groups");
    return res.data;
  },

  // 🔹 Bitta guruhni ID bo‘yicha olish
  async getById(id: string) {
    const res = await api.get(`/groups/${id}`);
    return res.data;
  },

  // 🔹 Yangi guruh yaratish
  async create(data: {
    name: string;
    teacherId: string;
    courseId: string;
    startDate?: string;
    endDate?: string;
  }) {
    const res = await api.post("/groups", data);
    return res.data;
  },

  // 🔹 Guruhni tahrirlash
  async update(
    id: string,
    data: Partial<{
      name: string;
      teacherId: string;
      courseId: string;
      startDate?: string;
      endDate?: string;
    }>
  ) {
    const res = await api.patch(`/groups/${id}`, data);
    return res.data;
  },

  // 🔹 Guruhni o‘chirish
  async delete(id: string) {
    const res = await api.delete(`/groups/${id}`);
    return res.data;
  },
};
