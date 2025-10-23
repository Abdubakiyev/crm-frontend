"use client";

import Sidebar from "@/components/Sidebar";
import AddTeacherModal from "@/components/AddTeacherModal";
import { useEffect, useState } from "react";
import { FiPhone, FiMail, FiSearch, FiPlus } from "react-icons/fi";
import { staffService } from "@/services/staff.service";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // API orqali o'qituvchilarni olish
  const fetchTeachers = async () => {
    try {
      const data = await staffService.getAll();
      setTeachers(data);
    } catch (err) {
      console.error(err);
      alert("O‘qituvchilarni olishda xatolik yuz berdi!");
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Faqat TEACHER rolidagi foydalanuvchilar va search filter
  const filteredTeachers = teachers
    .filter((teacher) => teacher.role === "TEACHER")
    .filter((teacher) =>
      teacher.user.firstName?.toLowerCase().includes(search.toLowerCase())
    );
  
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />

      <div className="flex-1 overflow-y-auto p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-black">O‘qituvchilar</h1>
            <p className="text-gray-500 text-sm">
              Barcha o‘qituvchilarni boshqarish
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <FiPlus size={16} />
            Yangi o‘qituvchi
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <FiSearch className="absolute top-3 left-4 text-gray-500" />
          <input
            type="text"
            placeholder="O‘qituvchi qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white placeholder-black"
          />
        </div>

        {/* Teacher Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-black">
                {teacher.user.firstName} {teacher.user.lastName}
              </h3>
              <p className="text-sm text-gray-500 mb-3">{teacher.role}</p>

              <div className="space-y-1 text-sm text-gray-700 mb-3">
                <div className="flex items-center gap-2">
                  <FiPhone className="text-gray-400" />
                  <span>{teacher.user.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMail className="text-gray-400" />
                  <span>{teacher.user.email}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <AddTeacherModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreated={fetchTeachers} // teacherlar ro'yxatini yangilash
        />
      </div>
    </div>
  );
}
