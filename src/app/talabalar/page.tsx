'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import AddTalabaModal from '@/components/AddTalabaModel';
import { FiPlus, FiSearch, FiPhone, FiMail } from 'react-icons/fi';
import { staffService } from '@/services/staff.service';
import { Staff } from '@/types';

export default function StudentsPage() {
  const [students, setStudents] = useState<Staff[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🔹 Talabalarni API orqali olish
  const fetchStudents = async () => {
    try {
      const data = await staffService.getAll();
      setStudents(data);
    } catch (err) {
      console.error(err);
      alert("Talabalarni olishda xatolik yuz berdi!");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 🔹 Search filter
  const filteredStudents = students
  .filter(student => student.role == "STUDENT") // faqat studentlar
  .filter(student =>
    student.user.firstName?.toLowerCase().includes(search.toLowerCase()) ||
    student.user.lastName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Talabalar</h1>
            <p className="text-gray-500">Barcha talabalarni boshqarish</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <FiPlus size={16} />
            Yangi talaba
          </button>
        </header>

        {/* Search */}
        <div className="relative mb-6 w-80">
          <FiSearch className="absolute top-3 left-4 text-gray-400" />
          <input
            type="text"
            placeholder="Talaba qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-black"
          />
        </div>

        {/* Student Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredStudents.map(student => (
            <div
              key={student.id}
              className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition"
            >
              <h3 className="text-lg font-semibold text-black">
                {student.user.firstName} {student.user.lastName}
              </h3>

              <div className="space-y-1 text-sm text-gray-700 mb-3">
                <div className="flex items-center gap-2">
                  <FiPhone className="text-gray-400" />
                  <span>{student.user.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMail className="text-gray-400" />
                  <span>{student.user.email}</span>
                </div>
              </div>

              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                  !student.isDeleted
                    ? 'bg-blue-800 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {!student.isDeleted ? "Activ" : "Not active"}
              </span>
            </div>
          ))}
        </div>

        {/* Modal */}
        <AddTalabaModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreated={fetchStudents} // Talabalar ro'yxatini yangilash
        />
      </main>
    </div>
  );
}
