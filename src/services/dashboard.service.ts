// services/dashboard.service.ts
import api from '@/utils/axios';

export const dashboardService = {
  getStats: async () => {
    const res = await api.get('/dashboard/stats'); // umumiy statistika
    return res.data;
  },
  getLatestGroups: async () => {
    const res = await api.get('/groups/latest'); // so‘nggi guruhlar
    return res.data;
  },
  getTodaysAttendance: async () => {
    const res = await api.get('/attendance/today'); // bugungi yo‘qlamalar
    return res.data;
  },
};
