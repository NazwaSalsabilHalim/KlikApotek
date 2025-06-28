import React, { useState } from "react";
import { BarChart2, Users, ClipboardList, Package, AlertTriangle, Menu, X } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";

const data = [
  { bulan: "Jan", penjualan: 240000 },
  { bulan: "Feb", penjualan: 180000 },
  { bulan: "Mar", penjualan: 220000 },
  { bulan: "Apr", penjualan: 200000 },
  { bulan: "Mei", penjualan: 260000 },
  { bulan: "Jun", penjualan: 210000 }
];

export default function DashboardAdmin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden" onClick={() => setSidebarOpen(false)}></div>
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 z-40 bg-white w-64 h-full shadow-lg transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 transition-transform duration-300 ease-in-out md:static md:block`}>
        <div className="p-6 border-b border-gray-200 flex justify-between items-center md:block">
          <h1 className="text-2xl font-bold text-green-700">KlikApotek</h1>
          <button className="md:hidden text-gray-600" onClick={() => setSidebarOpen(false)}>
            <X />
          </button>
        </div>
        <nav className="p-4 space-y-2">
          <Link to="/admin" className="block px-4 py-2 rounded text-gray-700 hover:bg-green-100">Dashboard</Link>
          <Link to="/obat" className="block px-4 py-2 rounded text-gray-700 hover:bg-green-100">Kelola Obat</Link>
          <Link to="/transaksi" className="block px-4 py-2 rounded text-gray-700 hover:bg-green-100">Kelola Transaksi</Link>
          <Link to="/pengguna" className="block px-4 py-2 rounded text-gray-700 hover:bg-green-100">Kelola Pengguna</Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 p-6 w-full">
        {/* Hamburger Button */}
        <button
          className="fixed top-4 left-4 z-50 md:hidden text-gray-700 bg-white p-2 rounded-full shadow"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-green-800">Dashboard Admin</h1>
          <p className="text-sm text-gray-600">Pantau aktivitas dan kelola data apotek secara real-time.</p>
        </div>

        {/* Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <CardStat title="Total Obat" value="134" icon={<Package />} />
          <CardStat title="Transaksi Hari Ini" value="Rp1.500.000" icon={<ClipboardList />} />
          <CardStat title="Pengguna Terdaftar" value="320" icon={<Users />} />
          <CardStat title="Stok Hampir Habis" value="12 Obat" icon={<AlertTriangle className="text-red-500" />} />
        </div>

        {/* Grafik Penjualan */}
        <div className="bg-white rounded-xl shadow p-6 mb-12">
          <h2 className="text-xl font-bold mb-4 text-green-800">Grafik Penjualan Bulanan</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bulan" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="penjualan" fill="#16a34a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Aktivitas Terbaru */}
        <div className="bg-white rounded-xl shadow p-6 mb-12">
          <h2 className="text-xl font-bold mb-4 text-green-800">Aktivitas Terbaru</h2>
          <ul className="space-y-4 text-sm text-gray-700">
            <li>✔️ Transaksi baru: Paracetamol 2 box oleh Clara Wijaya</li>
            <li>✔️ Update stok: Betadine (tambah 50)</li>
            <li>✔️ Pengguna baru: Ahmad Nasir mendaftar sebagai pelanggan</li>
            <li>⚠️ Stok rendah: Mylanta tinggal 5 pcs</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function CardStat({ title, value, icon }) {
  return (
    <div className="bg-white shadow rounded-xl p-4 flex items-center space-x-4">
      <div className="p-3 bg-green-100 text-green-600 rounded-full">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-lg font-bold text-green-800">{value}</p>
      </div>
    </div>
  );
}
