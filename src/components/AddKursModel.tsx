"use client";

import React, { useState } from "react";
import { courseService } from "@/services/course.service";

interface AddKursModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void; // ✅ yangi prop
}

const AddKursModal: React.FC<AddKursModalProps> = ({
  isOpen,
  onClose,
  onCreated,
}) => {
  const [form, setForm] = useState({
    name: "",
    price: 0,
    published: true,
    durationMont: 0,
    durationMinut: 0,
    weekDays: [] as number[],
    image: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await courseService.create({
        name: form.name,
        price: Number(form.price),
        published: form.published,
        durationMont: Number(form.durationMont),
        durationMinut: Number(form.durationMinut),
        weekDays: form.weekDays,
        image: form.image,
      });

      alert("Kurs muvaffaqiyatli qo‘shildi!");
      onClose();

      // ✅ tashqi komponentga signal yuborish
      if (onCreated) onCreated();

      // formni resetlash
      setForm({
        name: "",
        price: 0,
        published: true,
        durationMont: 0,
        durationMinut: 0,
        weekDays: [],
        image: "",
      });
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi!");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 overflow-auto p-4">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-lg relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          &times;
        </button>
        <h2 className="text-lg font-semibold mb-4 text-gray-900 text-center mt-4">
          Yangi kurs qo‘shish
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Kurs nomi
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Frontend Development"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Davomiyligi (oy)
            </label>
            <input
              type="number"
              name="durationMont"
              value={form.durationMont}
              onChange={handleChange}
              placeholder="6"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Kurs davomiyligi (daqiqa)
            </label>
            <input
              type="number"
              name="durationMinut"
              value={form.durationMinut}
              onChange={handleChange}
              placeholder="90"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Narxi</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="2500000"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Rasm URL</label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://cdn.example.com/images/frontend-course.jpg"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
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

export default AddKursModal;
