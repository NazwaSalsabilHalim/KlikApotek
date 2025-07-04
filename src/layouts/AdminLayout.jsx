import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import HeaderAdmin from "../components/HeaderAdmin";
import FooterGuest from "../components/FooterGuest";
import { FaChartBar, FaPills } from "react-icons/fa";
import { PackageSearch } from "lucide-react";

const AdminLayout = () => {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-green-50 to-white">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white flex flex-col py-8 px-6 shadow-lg sticky top-0 h-screen">
        <div className="text-3xl font-bold mb-12 text-center">KlikApotek</div>

        <NavLink
          to="/Admin"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg font-semibold transition mb-3 ${
              isActive ? "bg-green-800" : "hover:bg-green-600"
            }`
          }
        >
          <FaChartBar className="text-xl" />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/KelolaObat"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg font-semibold transition mb-3 ${
              isActive ? "bg-green-800" : "hover:bg-green-600"
            }`
          }
        >
          <FaPills className="text-xl" />
          <span>Kelola Obat</span>
        </NavLink>

        <NavLink
          to="/KonfirmasiPemesanan"
          className={({ isActive }) =>
            `flex items-center gap-3 p-3 rounded-lg font-semibold transition ${
              isActive ? "bg-green-800" : "hover:bg-green-600"
            }`
          }
        >
          <PackageSearch className="text-xl" />
          <span>Konfirmasi Pemesanan</span>
        </NavLink>
      </aside>

      {/* Konten + Header + Footer */}
      <div className="flex-1 flex flex-col">
        <HeaderAdmin />
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
        <FooterGuest />
      </div>
    </div>
  );
};

export default AdminLayout;