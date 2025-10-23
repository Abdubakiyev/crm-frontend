// /components/AddXonaModal.tsx
'use client';

import React, { useState } from "react";
import { roomService } from "@/services/room.service";

interface AddXonaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const AddXonaModal: React.FC<AddXonaModalProps> = ({ isOpen, onClose, onCreated }) => {
  const [form, setForm] = useState({
    name: "",
    romNumber: 0,
    pleaces: 0,
    isOpen: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm({ ...form, [name]: type === "number" ? Number(value) : value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await roomService.create(form);
      alert("Xona muvaffaqiyatli qo‘shildi!");
      onClose();
      if (onCreated) onCreated();
    } catch (err) {
      console.error(err);
      alert("Xona qo‘shishda xatolik yuz berdi!");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative overflow-y-auto max-h-[90vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          &times;
        </button>
        <h2 className="text-lg font-semibold mb-4 text-gray-900">Yangi xona qo‘shish</h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Xona nomi</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Xona raqami</label>
            <input
              type="number"
              name="romNumber"
              value={form.romNumber}
              onChange={handleChange}
              className="w-full border text-black rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Sig'imi</label>
            <input
              type="number"
              name="pleaces"
              value={form.pleaces}
              onChange={handleChange}
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Holati</label>
            <select
              name="isOpen"
              value={form.isOpen ? "true" : "false"}
              onChange={(e) => setForm({ ...form, isOpen: e.target.value === "true" })}
              className="w-full border rounded-md text-black px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="true">Bo'sh</option>
              <option value="false">Band</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
          >
            Saqlash
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddXonaModal;
