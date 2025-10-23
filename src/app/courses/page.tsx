'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { courseService } from '@/services/course.service';
import AddKursModal from '@/components/AddKursModel';

interface Course {
  id: string;
  name: string;
  price: number;
  published: boolean;
  durationMont: number;
  weekDays: number[];
  durationMinut: number;
  image: string;
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🟢 Kurslarni olish funksiyasi
  const fetchCourses = async () => {
    try {
      const data = await courseService.getAll();
      setCourses(data);
    } catch (err) {
      console.error(err);
      alert("Kurslarni olishda xatolik yuz berdi!");
    }
  };

  // 🟢 Component mount bo‘lganida kurslarni olish
  useEffect(() => {
    fetchCourses();
  }, []);

  // 🔍 Search filter
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Kurslar</h1>
            <p className="text-gray-500">Barcha kurslarni boshqarish</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <FiPlus size={16} />
            Yangi kurs
          </button>
        </header>

        {/* Search */}
        <div className="relative mb-4 w-80">
          <FiSearch className="absolute top-3 left-4 text-gray-400" />
          <input
            type="text"
            placeholder="Kurs qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-black"
          />
        </div>

        {/* Kurs kartalari */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-white p-4 rounded-lg shadow-lg hover:shadow-xl transition-all">
              {course.image && (
                <img src={course.image} alt={course.name} className="w-full h-40 object-cover rounded-lg mb-3"/>
              )}
              <h2 className="text-xl font-semibold text-gray-800">{course.name}</h2>
              <div className="mt-2 flex justify-between items-center text-sm text-gray-500">
                <span>Davomiyligi: {course.durationMont} oy</span>
                <span>Narxi: {course.price.toLocaleString()} so'm</span>
              </div>
              <div className="mt-2">
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${course.published ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}>
                  {course.published ? 'Chop etilgan' : 'Chop etilmagan'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <AddKursModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreated={fetchCourses} // ✅ kurslar ro'yxatini yangilash
        />
      </main>
    </div>
  );
}
