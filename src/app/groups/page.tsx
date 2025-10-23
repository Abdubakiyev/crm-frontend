'use client';

import React, { useEffect, useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { FiPlus, FiSearch } from 'react-icons/fi';
import AddGuruhModal from '@/components/AddGuruhModel';
import { groupService } from '@/services/group.service';
import { Group } from '@/types/group';


export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // 🔹 Guruhlarni backenddan olish
  const fetchGroups = async () => {
    try {
      const data = await groupService.getAll();
      setGroups(data);
    } catch (err) {
      console.error(err);
      alert('Guruhlarni olishda xatolik yuz berdi!');
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  // 🔹 Qidiruv
  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 p-6">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Guruhlar</h1>
            <p className="text-gray-500">Barcha guruhlarni boshqarish</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm"
          >
            <FiPlus size={16} />
            Yangi guruh
          </button>
        </header>

        {/* 🔍 Qidiruv input */}
        <div className="relative mb-4 w-80">
          <FiSearch className="absolute top-3 left-4 text-gray-400" />
          <input
            type="text"
            placeholder="Guruh qidirish..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-10 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-black"
          />
        </div>

        {/* 📋 Guruhlar jadvali */}
        <div className="overflow-x-auto rounded-lg shadow bg-white">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Nomi</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Kurs</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">O'qituvchi</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Xona</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Holat</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Boshlanish</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredGroups.length > 0 ? (
                filteredGroups.map((group) => (
                  <tr key={group.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{group.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {group.course?.name || '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {group.teacher
                        ? `${group.teacher.user.firstName} ${group.teacher.user.lastName}`
                        : '-'}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{group.rom.name || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          group.isStart
                            ? 'bg-blue-800 text-white'
                            : group.isEnd
                            ? 'bg-gray-400 text-white'
                            : 'bg-yellow-400 text-white'
                        }`}
                      >
                        {group.isStart
                          ? 'Boshlangan'
                          : group.isEnd
                          ? 'Tugagan'
                          : 'Kutilmoqda'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {new Date(group.startDate).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-gray-500 text-sm">
                    Guruhlar topilmadi
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ➕ Yangi guruh qo‘shish modal */}
        <AddGuruhModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onCreated={fetchGroups}
        />
      </main>
    </div>
  );
}
