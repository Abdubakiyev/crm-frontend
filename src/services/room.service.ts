import api from "@/utils/axios";

export const roomService = {
  // Barcha roomlarni olish
  async getAll() {
    const res = await api.get("/rooms"); 
    return res.data;
  },

  // Yangi room yaratish
  async create(data: {
    name: string;
    romNumber: number;
    pleaces: number;
    isOpen?: boolean;
  }) {
    const res = await api.post("/rooms", data);
    return res.data;
  },

  // Roomni yangilash
  async update(id: string, data: {
    name?: string;
    romNumber?: number;
    pleaces?: number;
    isOpen?: boolean;
  }) {
    const res = await api.put(`/rooms/${id}`, data);
    return res.data;
  },

  // Roomni o‘chirish
  async delete(id: string) {
    const res = await api.delete(`/rooms/${id}`);
    return res.data;
  },
};
