import React from "react";
import {
  FaChartBar,
  FaPills,
  FaUsers,
  FaClipboardList,
  FaExclamationTriangle,
} from "react-icons/fa";
import { PackageSearch } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { NavLink } from "react-router-dom";
import Sidebar from "../components/Sidebar"; // sesuaikan dengan path folder kamu

const data = [
  { bulan: "Jan", penjualan: 240000 },
  { bulan: "Feb", penjualan: 180000 },
  { bulan: "Mar", penjualan: 220000 },
  { bulan: "Apr", penjualan: 200000 },
  { bulan: "Mei", penjualan: 260000 },
  { bulan: "Jun", penjualan: 210000 },
];

// Komponen untuk Kartu Statistik
function CardStat({ title, value, icon }) {
  return (
    <div className="bg-white shadow rounded-xl p-4 flex items-center space-x-4">
      <div className="p-3 bg-green-100 text-green-600 rounded-full text-xl">
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-lg font-bold text-green-800">{value}</p>
      </div>
    </div>
  );
}

export default function DashboardAdmin() {
  const aktivitas = [
    "✔ Transaksi baru: Paracetamol 2 box oleh Clara Wijaya",
    "✔ Update stok: Betadine (tambah 50)",
    "✔ Pengguna baru: Ahmad Nasir mendaftar sebagai pelanggan",
    "⚠ Stok rendah: Mylanta tinggal 5 pcs",
  ];

  return (
    <div className="flex min-h-screen">
      {/* Konten Utama */}
      <main className="flex-1 p-8 bg-gradient-to-br from-green-50 to-white">
        <h1 className="text-4xl font-extrabold text-green-700 mb-4 text-center">
          Dashboard Admin
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Pantau aktivitas dan kelola data apotek secara real-time.
        </p>

        {/* Statistik */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <CardStat title="Total Obat" value="134" icon={<FaPills />} />
          <CardStat
            title="Transaksi Hari Ini"
            value="Rp1.500.000"
            icon={<FaClipboardList />}
          />
          <CardStat
            title="Pengguna Terdaftar"
            value="320"
            icon={<FaUsers />}
          />
          <CardStat
            title="Stok Hampir Habis"
            value="12 Obat"
            icon={<FaExclamationTriangle className="text-red-500" />}
          />
        </div>

        {/* Grafik Penjualan */}
        <div className="bg-white rounded-2xl shadow p-6 mb-12">
          <h2 className="text-xl font-bold mb-4 text-green-800 text-center">
            Grafik Penjualan Bulanan
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="bulan" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="penjualan" fill="#16a34a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Aktivitas Terbaru */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold mb-4 text-green-800 text-center">
            Aktivitas Terbaru
          </h2>
          <ul className="space-y-4 text-sm text-gray-700">
            {aktivitas.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
