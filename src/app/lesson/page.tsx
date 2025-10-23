"use client";

import AddLessonModal from "@/components/AddLesson";
import Sidebar from "@/components/Sidebar";
import { useEffect, useState } from "react";
import { FiPlus } from "react-icons/fi";

import { Group } from "@/types/group";
import { Lesson } from "@/types/lesson";
import { groupService } from "@/services/group.service";
import { lessonService } from "@/services/lesson.service";

export default function LessonsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🔹 Guruhlarni olish
  const fetchGroups = async () => {
    try {
      const data = await groupService.getAll();
      setGroups(data);
      if (data.length > 0) {
        setSelectedGroupId(data[0].id); // Default tanlangan guruh
      }
    } catch (error) {
      console.error("❌ Guruhlarni olishda xato:", error);
    }
  };

  // 🔹 Darslarni olish
  const fetchLessons = async (groupId?: string) => {
    const id = groupId || selectedGroupId;
    if (!id) return;
    try {
      const data = await lessonService.getByGroupId(id);
      setLessons(data);
    } catch (error) {
      console.error("❌ Darslarni olishda xato:", error);
    }
  };

  // 🔹 Yangi dars yaratgandan keyin yangilash
  const onCreate = async () => {
    await fetchLessons(selectedGroupId);
  };

  // 🔹 Boshlang‘ich yuklash
  useEffect(() => {
    fetchGroups();
  }, []);

  // 🔹 Guruh o‘zgarsa — darslarni yangilash
  useEffect(() => {
    if (selectedGroupId) {
      fetchLessons(selectedGroupId);
    }
  }, [selectedGroupId]);

  // 🔹 Hozir tanlangan guruhni topamiz
  const selectedGroup = groups.find((g) => g.id === selectedGroupId);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white shadow-xl min-h-screen fixed left-0 top-0 border-r border-gray-800">
        <Sidebar />
      </aside>

      {/* Main Section */}
      <section className="flex-1 ml-64 p-10 text-gray-900">
        {/* Header */}
        <header className="flex items-center justify-between mb-10 border-b pb-4 border-gray-200">
          <h1 className="text-2xl font-bold text-gray-800">
            {selectedGroup
              ? `${selectedGroup.name} guruhidagi darslar`
              : "Guruh tanlanmagan"}
          </h1>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl shadow-md transition-all duration-200 hover:shadow-lg"
          >
            <FiPlus size={18} />
            <span>Yangi dars</span>
          </button>
        </header>

        {/* Group Selection */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 text-center">
            Guruhni tanlang
          </h2>

          <select
            className="mb-8 p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full text-gray-700 bg-gray-50 transition"
            value={selectedGroupId}
            onChange={(e) => {
              const newId = e.target.value;
              setSelectedGroupId(newId);
              fetchLessons(newId);
            }}
          >
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>

          {/* Lessons Table */}
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="w-full border-collapse">
              <thead className="bg-indigo-50">
                <tr>
                  <th className="py-3 px-4 text-left text-gray-700 font-semibold border-b">
                    Nechanchi dars
                  </th>
                  <th className="py-3 px-4 text-left text-gray-700 font-semibold border-b">
                    Boshlanishi
                  </th>
                  <th className="py-3 px-4 text-left text-gray-700 font-semibold border-b">
                    Tugashi
                  </th>
                  <th className="py-3 px-4 text-left text-gray-700 font-semibold border-b">
                    O‘qituvchi
                  </th>
                  <th className="py-3 px-4 text-left text-gray-700 font-semibold border-b">
                    Guruh
                  </th>
                </tr>
              </thead>
              <tbody>
                {lessons.length > 0 ? (
                  lessons.map((lesson) => (
                    <tr
                      key={lesson.id}
                      className="hover:bg-gray-50 transition-colors border-b"
                    >
                      <td className="py-3 px-4">{lesson.lessonNumber}</td>
                      <td className="py-3 px-4">
                        {new Date(lesson.startDate).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        {new Date(lesson.endDate).toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        {lesson.teacher?.user?.lastName ?? "Noma’lum"}
                      </td>
                      <td className="py-3 px-4">
                        {lesson.group?.name ?? "Noma’lum"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={5}
                      className="text-center py-5 text-gray-500 italic"
                    >
                      Ushbu guruhda hali darslar mavjud emas.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Add Lesson Modal */}
      <AddLessonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreated={onCreate}
      />
    </main>
  );
}
