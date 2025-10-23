'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { dashboardService } from '@/services/dashboard.service';
import { toast } from 'react-hot-toast';

export default function Home() {
  const [stats, setStats] = useState({
    teachers: 0,
    students: 0,
    groups: 0,
    rooms: 0,
  });
  const [latestGroups, setLatestGroups] = useState<any[]>([]);
  const [todaysAttendance, setTodaysAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);

        const [s, g, a] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getLatestGroups(),
          dashboardService.getTodaysAttendance(),
        ]);

        setStats(s);
        setLatestGroups(g);
        setTodaysAttendance(a);
      } catch (err) {
        console.error(err);
        toast.error('Dashboard ma’lumotlarini olishda xatolik!');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-8">
        <div>
          <h1 className="text-3xl font-bold text-black">Dashboard</h1>
          <p className="text-gray-500 mt-1">O‘quv markazingizning umumiy statistikasi</p>
        </div>

        {/* Statistik kartalar */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-lg p-5 shadow-sm hover:scale-105 transition-transform">
            <p className="text-sm text-gray-500 mb-2">Jami O‘qituvchilar</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-black">{stats.teachers}</span>
              <span className="text-indigo-600 text-lg">👨‍🏫</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm hover:scale-105 transition-transform">
            <p className="text-sm text-gray-500 mb-2">Jami Talabalar</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-black">{stats.students}</span>
              <span className="text-indigo-600 text-lg">🎓</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm hover:scale-105 transition-transform">
            <p className="text-sm text-gray-500 mb-2">Faol Guruhlar</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-black">{stats.groups}</span>
              <span className="text-green-600 text-lg">📘</span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm hover:scale-105 transition-transform">
            <p className="text-sm text-gray-500 mb-2">Xonalar</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-black">{stats.rooms}</span>
              <span className="text-yellow-500 text-lg">🏫</span>
            </div>
          </div>
        </div>

        {/* Pastki bloklar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {/* So‘nggi guruhlar */}
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-black">So‘nggi Guruhlar</h2>
            <div className="space-y-3">
              {latestGroups.map((group) => (
                <div key={group.id} className="bg-gray-100 rounded-md px-4 py-3 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-black">{group.name}</p>
                    <p className="text-sm text-gray-500">{group.teacherName}</p>
                  </div>
                  <p className="text-sm text-gray-600">{group.studentsCount} talaba</p>
                </div>
              ))}
            </div>
          </div>

          {/* Bugungi Yo‘qlamalar */}
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h2 className="text-lg font-semibold mb-4 text-black">Bugungi Yo‘qlamalar</h2>
            <div className="space-y-3">
              {todaysAttendance.map((att) => (
                <div key={att.lessonId} className="bg-gray-100 rounded-md px-4 py-3 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-black">{att.lessonName}</p>
                  </div>
                  <p className="text-green-600 font-semibold text-sm">{att.present}/{att.total}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
