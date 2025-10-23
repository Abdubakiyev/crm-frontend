"use client";

import React, { FormEvent, useState, useEffect } from "react";
import { courseService } from "@/services/course.service";
import { groupService } from "@/services/group.service";
import { roomService } from "@/services/room.service"; // ✅ yangi qo‘shildi
import { Staff } from "@/types";
import { staffService } from "@/services/staff.service";



interface AddGuruhModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const AddGuruhModal: React.FC<AddGuruhModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  // 🔹 State
  const [requestData, setRequestData] = useState<Record<string, any>>({});
  const [courses, setCourses] = useState<{ id: string; name: string }[]>([]);
  const [teachers, setTeachers] = useState<Staff[]>([]);
  const [rooms, setRooms] = useState<{ id: string; name: string }[]>([]); // ✅ xonalar
  const [loading, setLoading] = useState(false);

  // 🔹 Kurs, o‘qituvchi va xonalarni olish
  useEffect(() => {
    if (!isOpen) return;

    const fetchData = async () => {
      try {
        const [coursesData, teachersData, roomsData] = await Promise.all([
          courseService.getAll(),
          staffService.getAll(),
          roomService.getAll(), // ✅ xonalarni olish
        ]);
        setCourses(coursesData);
        setTeachers(teachersData);
        setRooms(roomsData);
      } catch (err) {
        console.error("Ma'lumotlarni olishda xatolik:", err);
        alert("Kurs, o‘qituvchi yoki xonalarni olishda xatolik yuz berdi!");
      }
    };

    fetchData();
  }, [isOpen]);

  useEffect(() => {
      console.log(teachers)
  }, [teachers])

  // 🔹 Guruh yaratish
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: requestData.name,
        teacherId: requestData.teacherId,
        courseId: requestData.courseId,
        romId: requestData.romId, // ✅ backendda aynan "romId" deb yozilgan
        inActive: true,
        isEnd: false,
        isStart: true,
        startDate: requestData.startDate,
      };
      console.log(payload)

      await groupService.create(payload);
      alert("✅ Guruh muvaffaqiyatli yaratildi!");
      onClose();
      onCreated?.();
      setRequestData({});

    } catch (error) {
      console.error("Guruh yaratishda xatolik:", error);
      alert("❌ Guruh yaratishda xatolik yuz berdi!");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  // 🔹 UI
  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative">
        {/* Yopish tugmasi */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          &times;
        </button>

        <h2 className="text-lg font-semibold mb-4 text-gray-900">
          Yangi guruh qo‘shish
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Guruh nomi */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Guruh nomi
            </label>
            <input
              type="text"
              placeholder="Frontend Guruh 1"
              value={requestData.name || ""}
              onChange={(e) =>
                setRequestData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Kurs tanlash */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Kurs
            </label>
            <select
              value={requestData.courseId || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  courseId: e.target.value,
                }))
              }
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Tanlang</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.name}
                </option>
              ))}
            </select>
          </div>

          {/* O‘qituvchi tanlash */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              O‘qituvchi
            </label>
            <select
              value={requestData.teacherId || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  teacherId: e.target.value,
                }))
              }
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Tanlang</option>
              {teachers.filter(t => t.role == "TEACHER").map((t) => (
                <option key={t.id} value={t.id}>
                  {t.user.firstName} {t.user.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Xona tanlash */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Xona
            </label>
            <select
              value={requestData.romId || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  romId: e.target.value,
                }))
              }
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Tanlang</option>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </div>

          {/* Boshlanish sanasi */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Boshlanish sanasi
            </label>
            <input
              type="date"
              value={requestData.startDate || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  startDate: e.target.value,
                }))
              }
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Saqlash tugmasi */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-md text-white transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700"
            }`}
          >
            {loading ? "Saqlanmoqda..." : "Saqlash"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddGuruhModal;
