"use client";

import React, { useState } from "react";
import { staffService } from "@/services/staff.service";
import api from "@/utils/axios";

interface AddTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const AddTeacherModal: React.FC<AddTeacherModalProps> = ({ isOpen, onClose , onCreated}) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    birthDay: "",
    father: "",
    image: "",
    role: "TEACHER",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
  
    try {
      const userRes = await api.post("/users", form);
      const userId = userRes.data.id;
  
      await staffService.create({
        userId,
        role: form.role,
      });
  
      alert("O‘qituvchi muvaffaqiyatli qo‘shildi!");
      
      onClose(); // modalni yopish
      
      // ✅ Teacher yaratgandan keyin parentga signal berish
      if (onCreated) {
        onCreated();
      }
  
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi!");
    }
  };  

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md relative flex flex-col max-h-[90vh]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
        >
          &times;
        </button>

        <h2 className="text-lg font-semibold mb-4 text-gray-900 text-center mt-4">
          Yangi o‘qituvchi qo‘shish
        </h2>

        {/* Form container with scroll */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 p-4 overflow-y-auto flex-1"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">Ism</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="Ism"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Familiya</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Familiya"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="email@example.com"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Telefon</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+998901234567"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Parol</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Parol"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Tug‘ilgan sana</label>
            <input
              type="date"
              name="birthDay"
              value={form.birthDay}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Otasi ismi</label>
            <input
              type="text"
              name="father"
              value={form.father}
              onChange={handleChange}
              placeholder="Otasi ismi"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Profil rasmi URL</label>
            <input
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Rol</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2 mt-1 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            >
              <option value="ADMIN">ADMIN</option>
              <option value="TEACHER">TEACHER</option>
              <option value="ASISTANT">ASISTANT</option>
              <option value="STUDENT">STUDENT</option>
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

export default AddTeacherModal;
