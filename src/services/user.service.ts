import api from "@/utils/axios";

export const userService = {
  async getAll()  {
    const res = await api.get("/users");
    console.log(res.data)
    return res.data;
  },

};
