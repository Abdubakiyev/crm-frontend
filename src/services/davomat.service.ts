import { Attendance } from "@/types/yoqlama";
import api from "@/utils/axios";

export const attendanceService = {
  // 🔹 1. Barcha davomatlarni olish
  async getAll(): Promise<Attendance[]> {
    const res = await api.get<Attendance[]>("/attendentional");
    return res.data;
  },

  // 🔹 2. Dars bo‘yicha davomatlarni olish
  async getByLesson(lessonId: string): Promise<Attendance[]> {
    const res = await api.get<Attendance[]>(`/attendentional/lesson/${lessonId}`);
    return res.data;
  },

  // 🔹 3. Talaba bo‘yicha davomatlarni olish
  async getByStudent(studentId: string): Promise<Attendance[]> {
    const res = await api.get<Attendance[]>(`/attendentional/student/${studentId}`);
    return res.data;
  },

  // 🔹 4. Yangi davomat qo‘shish
  async create(data: {
    lessonId: string;
    studentId: string;
    kelganVaqti: string; // ISO format
    kelgan: boolean;
  }): Promise<Attendance> {
    const res = await api.post<Attendance>("/attendentional", data);
    return res.data;
  },

  // 🔹 5. Davomatni yangilash (kelgan yoki kelmagan)
  async update(
    id: string,
    data: { kelgan?: boolean; kelganVaqti?: string }
  ): Promise<Attendance> {
    const res = await api.patch<Attendance>(`/attendentional/${id}`, data);
    return res.data;
  },

  // 🔹 6. Davomatni o‘chirish
  async remove(id: string): Promise<void> {
    await api.delete(`/attendentional/${id}`);
  },
};
