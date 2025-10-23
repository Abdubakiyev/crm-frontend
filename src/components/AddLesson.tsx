"use client";

import React, { useState, useEffect, FormEvent } from "react";
import { groupService } from "@/services/group.service";
import { staffService } from "@/services/staff.service";
import { lessonService } from "@/services/lesson.service";

interface AddLessonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const AddLessonModal: React.FC<AddLessonModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const [requestData, setRequestData] = useState<Record<string, any>>({});
  const [groups, setGroups] = useState<{ id: string; name: string }[]>([]);
  const [teachers, setTeachers] = useState<
    { id: string; user: { firstName: string; lastName: string }; role: string }[]
  >([]);
  const [loading, setLoading] = useState(false);

  // 🔹 Guruhlar va o‘qituvchilarni olish
  useEffect(() => {
    if (!isOpen) return;

    const fetchData = async () => {
      try {
        const [groupsData, teachersData] = await Promise.all([
          groupService.getAll(),
          staffService.getAll(),
        ]);
        setGroups(groupsData);
        setTeachers(teachersData.filter((t) => t.role === "TEACHER"));
      } catch (err) {
        console.error("Ma'lumotlarni olishda xatolik:", err);
        alert("❌ Guruh yoki o‘qituvchilarni olishda xatolik yuz berdi!");
      }
    };

    fetchData();
  }, [isOpen]);

  // 🔹 Dars yaratish
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      const payload = {
        groupId: requestData.groupId,
        teacherId: requestData.teacherId,
        lessonNumber: Number(requestData.lessonNumber),
        startDate: new Date(requestData.startDate).toISOString(),
        endDate: new Date(requestData.endDate).toISOString(),
      };
  
      await lessonService.create(payload);
      alert("✅ Dars muvaffaqiyatli qo‘shildi!");
      onClose();
      onCreated?.();
      setRequestData({});
    } catch (error) {
      console.error("Dars yaratishda xatolik:", error);
      alert("❌ Dars yaratishda xatolik yuz berdi!");
    } finally {
      setLoading(false);
    }
  };
  

  if (!isOpen) return null;

  // 🔹 UI
  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          &times;
        </button>

        <h2 className="text-lg font-semibold mb-4 text-gray-900">
          Yangi dars qo‘shish
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Guruh tanlash */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Guruh
            </label>
            <select
              value={requestData.groupId || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  groupId: e.target.value,
                }))
              }
              className="w-full border rounded-md px-3 py-2 mt-1 text-black focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Tanlang</option>
              {groups.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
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
              className="w-full border rounded-md px-3 py-2 mt-1 text-black focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="">Tanlang</option>
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.user.firstName} {t.user.lastName}
                </option>
              ))}
            </select>
          </div>

          {/* Dars raqami */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Dars raqami
            </label>
            <input
              type="number"
              placeholder="1"
              value={requestData.lessonNumber || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  lessonNumber: e.target.value,
                }))
              }
              className="w-full border rounded-md px-3 py-2 mt-1 text-black focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          {/* Boshlanish va tugash sanalari */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Boshlanish vaqti
            </label>
            <input
              type="datetime-local"
              value={requestData.startDate || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  startDate: e.target.value,
                }))
              }
              className="w-full border rounded-md px-3 py-2 mt-1 text-black focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Tugash vaqti
            </label>
            <input
              type="datetime-local"
              value={requestData.endDate || ""}
              onChange={(e) =>
                setRequestData((prev) => ({
                  ...prev,
                  endDate: e.target.value,
                }))
              }
              className="w-full border rounded-md px-3 py-2 mt-1 text-black focus:ring-2 focus:ring-indigo-500"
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

export default AddLessonModal;
