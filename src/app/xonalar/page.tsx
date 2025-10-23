// /pages/RoomsPage.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { roomService } from '@/services/room.service';
import AddXonaModal from '@/components/AddXonaModel';

export default function RoomsPage() {
  const [rooms, setRooms] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🟢 API orqali xonalarni olish
  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const data = await roomService.getAll();
      setRooms(data);
    } catch (err) {
      console.error(err);
      alert("Xonalarni olishda xatolik yuz berdi!");
    }
  };

  const filteredRooms = rooms.filter((room) =>
    room.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Xonalar</h1>
            <p className="text-gray-500">Barcha xonalarni boshqarish</p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 text-sm"
          >
            <FiPlus size={16} />
            Yangi xona
          </button>
        </header>

        <div className="relative mb-6 w-full max-w-md">
          <FiSearch className="absolute top-3 left-4 text-gray-400" />
          <input
            type="text"
            placeholder="Xona qidirish..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-lg px-12 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-black"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white p-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <h2 className="text-2xl font-semibold text-gray-800">{room.name}</h2>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-sm text-gray-500">Sig'imi: {room.pleaces} kishi</span>
                <span className="text-sm text-gray-500">Xona raqami: {room.romNumber}</span>
              </div>
              <div className="mt-4">
                {room.isOpen ? (
                  <span className="inline-block px-4 py-2 rounded-full text-xs font-semibold bg-green-600 text-white">
                    Bo'sh
                  </span>
                ) : (
                  <span className="inline-block px-4 py-2 rounded-full text-xs font-semibold bg-red-600 text-white">
                    Band
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <AddXonaModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreated={fetchRooms} // Yangi xona qo‘shilganda ro'yxat yangilanadi
        />
      </main>
    </div>
  );
}
