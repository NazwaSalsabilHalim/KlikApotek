import React from "react";
import { NavLink } from "react-router-dom";
import { FaChartBar, FaPills } from "react-icons/fa";
import { PackageSearch } from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/Admin",
      icon: <FaChartBar className="text-lg" />,
    },
    {
      name: "Kelola Obat",
      path: "/KelolaObat",
      icon: <FaPills className="text-lg" />,
    },
    {
      name: "Konfirmasi Pemesanan",
      path: "/KonfirmasiPemesanan",
      icon: <PackageSearch className="text-lg" />,
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 shadow-sm min-h-screen flex flex-col py-8 px-6">
      {/* Logo */}
      <div className="text-2xl font-bold text-green-700 mb-10 text-center tracking-wide">
        <span className="inline-block px-2 py-1 bg-green-100 rounded-xl">KlikApotek</span>
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-3">
        {menuItems.map((item) => (
          <NavLink
            to={item.path}
            key={item.name}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all ${
                isActive
                  ? "bg-green-100 text-green-700 shadow-sm"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <div className="w-5 h-5">{item.icon}</div>
            <span className="text-sm">{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer opsional */}
      <div className="mt-auto text-xs text-gray-400 text-center pt-6 border-t border-gray-100">
        &copy; 2025 KlikApotek
      </div>
    </aside>
  );
}
