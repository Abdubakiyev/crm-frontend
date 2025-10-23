// components/Sidebar.tsx

"use client";

import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";

const menuItems = [
  { name: "Dashboard", icon: "📊", path: "/" },
  { name: "O'qituvchilar", icon: "👨‍🏫", path: "/oqituvchilar" },
  { name: "Talabalar", icon: "🎓", path: "/talabalar" },
  { name: "lesson", icon: "🎓", path: "/lesson" },
  { name: "Guruhlar", icon: "👥", path: "/groups" },
  { name: "Kurslar", icon: "📚", path: "/courses" },
  { name: "Xonalar", icon: "🏫", path: "/xonalar" },
  { name: "Yo'qlama", icon: "✅", path: "/yoqlama" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <aside className="w-80 h-screen bg-gray-900 text-white p-6">
      <h2 className="text-2xl font-bold mb-10 leading-tight">
        O'quv Markazi <br />
        <span className="text-gray-400 text-base font-normal">CRM</span>
      </h2>
      <ul className="space-y-3">
        {menuItems.map((item) => (
          <li
            key={item.name}
            onClick={() => router.push(item.path)}
            className={clsx(
              "flex items-center gap-3 px-4 py-2 rounded-md cursor-pointer transition-colors",
              pathname === item.path
                ? "bg-indigo-600 text-white"
                : "hover:bg-gray-700 text-gray-300"
            )}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
