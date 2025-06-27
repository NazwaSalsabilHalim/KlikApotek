import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { LayoutDashboard, ListOrdered, Edit3, Trash2, PlusCircle } from "lucide-react";

const chartData = [
  { name: "Jan", sales: 4000 },
  { name: "Feb", sales: 3000 },
  { name: "Mar", sales: 5000 },
  { name: "Apr", sales: 4780 },
  { name: "Mei", sales: 5890 },
  { name: "Jun", sales: 4390 }
];

const medicineData = [
  { id: 1, name: "Paracetamol", price: 6000, stock: 120 },
  { id: 2, name: "Betadine", price: 10000, stock: 80 }
];

export default function DashboardAdmin() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white p-6 shadow-md flex flex-col">
        <h2 className="text-2xl font-bold mb-10">KlikApotek Admin</h2>
        <nav className="space-y-4">
          <button onClick={() => setActiveMenu("dashboard")} className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded transition ${activeMenu === "dashboard" ? "bg-green-800" : "hover:bg-green-800"}`}>
            <LayoutDashboard className="w-5 h-5" />
            <span className="font-medium">Dashboard</span>
          </button>
          <button onClick={() => setActiveMenu("obat")} className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded transition ${activeMenu === "obat" ? "bg-green-800" : "hover:bg-green-800"}`}>
            <ListOrdered className="w-5 h-5" />
            <span className="font-medium">Data Obat</span>
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 p-10">
        {activeMenu === "dashboard" && (
          <>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Ringkasan Penjualan</h1>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" stroke="#4B5563" />
                  <YAxis stroke="#4B5563" />
                  <Tooltip />
                  <Bar dataKey="sales" fill="#10B981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeMenu === "obat" && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Manajemen Obat</h2>
              <Link
                to="/tambah"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
              >
                <PlusCircle className="w-5 h-5" /> Tambah Obat
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left bg-white rounded-xl shadow-md">
                <thead className="bg-green-600 text-white">
                  <tr>
                    <th className="p-4">Nama Obat</th>
                    <th className="p-4">Harga</th>
                    <th className="p-4">Stok</th>
                    <th className="p-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {medicineData.map((med) => (
                    <tr key={med.id} className="border-b hover:bg-gray-100">
                      <td className="p-4">{med.name}</td>
                      <td className="p-4">Rp{med.price.toLocaleString()}</td>
                      <td className="p-4">{med.stock}</td>
                      <td className="p-4 flex gap-2">
                        <button className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 flex items-center gap-1">
                          <Edit3 className="w-4 h-4" /> Edit
                        </button>
                        <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 flex items-center gap-1">
                          <Trash2 className="w-4 h-4" /> Hapus
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
