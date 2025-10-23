import { Staff } from "@/types";
import api from "@/utils/axios";

export const staffService = {
  async getAll() : Promise<Staff[]> {
    const res = await api.get<Staff[]>("/staff");
    return res.data;
  },

  async create(data: {
    userId: string;
    role: string;
  }) {
    const res = await api.post("/staff", data);
    return res.data;
  },
};
