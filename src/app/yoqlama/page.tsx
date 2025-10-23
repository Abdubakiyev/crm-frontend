'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { FiSave, FiX } from 'react-icons/fi';
import { Attendance } from '@/types/yoqlama';
import { toast } from 'react-hot-toast';
import { attendanceService } from '@/services/davomat.service';

export default function AttendancePage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [lessons, setLessons] = useState<any[]>([]);
  const [selectedGroup, setSelectedGroup] = useState('');
  const [selectedLesson, setSelectedLesson] = useState('');
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(false);

  // 1️⃣ Guruhlarni olish
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/groups`);
        const data = await res.json();
        setGroups(data);
      } catch (err) {
        console.error(err);
        toast.error("Guruhlarni olishda xatolik!");
      }
    })();
  }, []);

  // 2️⃣ Guruh tanlanganda shu guruhdagi darslarni olish
  useEffect(() => {
    if (!selectedGroup) {
      setLessons([]);
      setSelectedLesson('');
      setAttendance([]);
      return;
    }

    (async () => {
      try {
        setLoading(true);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/lessons/group/${selectedGroup}`);
        const data = await res.json();
        setLessons(Array.isArray(data) ? data : []);
        if (!Array.isArray(data) || data.length === 0) {
          toast("Bu guruhda darslar topilmadi");
        }
      } catch (err) {
        console.error(err);
        toast.error("Darslarni olishda xatolik!");
      } finally {
        setLoading(false);
      }
    })();
  }, [selectedGroup]);

  // 3️⃣ Dars tanlanganda davomatni olish
  useEffect(() => {
    if (!selectedLesson) {
      setAttendance([]);
      return;
    }

    (async () => {
      try {
        setLoading(true);
        const attendances = await attendanceService.getByLesson(selectedLesson);
        setAttendance(attendances);
      } catch (err) {
        console.error(err);
        toast.error("Davomatlarni olishda xatolik!");
      } finally {
        setLoading(false);
      }
    })();
  }, [selectedLesson]);

  // 4️⃣ Davomat statusini o‘zgartirish
  const toggleAttendance = (id: string) => {
    setAttendance(prev =>
      prev.map(a =>
        a.id === id ? { ...a, kelgan: !a.kelgan } : a
      )
    );
  };

  // 5️⃣ Saqlash
  const saveAttendance = async () => {
    if (!selectedLesson) {
      toast.error("Avval darsni tanlang!");
      return;
    }

    try {
      setLoading(true);
      for (const att of attendance) {
        await attendanceService.create({
          lessonId: selectedLesson,
          studentId: att.student.id,
          kelgan: att.kelgan,
          kelganVaqti: att.kelganVaqti ?? new Date().toISOString(),
        });
      }
      toast.success("Davomat saqlandi!");
    } catch (err) {
      console.error(err);
      toast.error("Saqlashda xatolik!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex max-h-screen bg-gray-100 overflow-hidden">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Yo‘qlama</h1>
            <p className="text-gray-500">Talabalar davomat jurnali</p>
          </div>
        </header>

        {/* Guruh va dars tanlash */}
        <div className="mb-6 flex items-center gap-6">
          {/* Guruh */}
          <div className="flex items-center gap-2">
            <label className="text-gray-600">Guruh</label>
            <select
              value={selectedGroup}
              onChange={(e) => {
                setSelectedGroup(e.target.value);
                setSelectedLesson('');
                setAttendance([]);
              }}
              className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Guruhni tanlang</option>
              {groups.map((group: any) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>
          </div>

          {/* Dars */}
          <div className="flex items-center gap-2">
            <label className="text-gray-600">Dars</label>
            <select
              value={selectedLesson}
              onChange={(e) => setSelectedLesson(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              disabled={!lessons.length}
            >
              <option value="">Darsni tanlang</option>
              {lessons.map((lesson: any) => (
                <option key={lesson.id} value={lesson.id}>
                  {`Dars №${lesson.lessonNumber}`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Talabalar ro‘yxati */}
        {loading && <p>Yuklanmoqda...</p>}

        {!loading && selectedLesson && (
          <div className="max-h-[60vh] overflow-y-auto">
            <h3 className="text-xl font-semibold text-gray-800">Talabalar ro‘yxati</h3>
            {attendance.length === 0 ? (
              <p className="mt-4 text-gray-500">Davomat ma’lumotlari yo‘q</p>
            ) : (
              <div className="mt-4 space-y-2">
                <span className="text-sm text-gray-500">
                  Kelgan: {attendance.filter(a => a.kelgan).length} / {attendance.length}
                </span>
                <div className="mt-2 space-y-2">
                  {attendance.map((a) => (
                    <div
                      key={a.id}
                      className="flex justify-between items-center bg-gray-200 rounded-2xl p-3"
                    >
                      <span className="text-gray-700">
                        {a.student.user.firstName ?? 'Noma’lum talaba'}
                      </span>
                      <button
                        onClick={() => toggleAttendance(a.id)}
                        className={`px-4 py-2 text-sm font-semibold rounded-full ${
                          a.kelgan ? 'bg-green-500' : 'bg-red-500'
                        } text-white`}
                      >
                        {a.kelgan ? 'Kelgan' : 'Kelmagan'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tugmalar */}
        {selectedLesson && attendance.length > 0 && (
          <div className="mt-6 flex justify-end gap-4">
            <button
              onClick={() => setAttendance([])}
              className="bg-gray-300 text-gray-700 px-6 py-3 rounded-lg flex items-center gap-2 text-sm"
            >
              <FiX size={16} />
              Bekor qilish
            </button>
            <button
              disabled={loading}
              onClick={saveAttendance}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 text-sm disabled:bg-blue-300"
            >
              <FiSave size={16} />
              {loading ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
