import React from 'react';
import { FaUser, FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function DashboardAdmin() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Header */}
      <header className="bg-white shadow px-6 py-4 flex items-center justify-between">
        <div className="text-green-600 text-2xl font-bold">
          KlikApotek - Admin
        </div>

        <div className="flex-grow mx-8 max-w-md w-full">
          <input
            type="text"
            placeholder="Cari obat, produk medis..."
            className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring focus:border-green-400"
          />
        </div>

        <div className="flex items-center space-x-6">
          <FaUser className="text-gray-600 text-lg cursor-pointer" />
          <FaShoppingCart className="text-gray-600 text-lg cursor-pointer" />
        </div>

        <nav className="ml-10 space-x-6 hidden md:flex">
          <button className="text-gray-700 hover:text-green-600">Beranda</button>
          <button className="text-gray-700 hover:text-green-600">Tentang Kami</button>
          <Link to="/katalog">
            <button className="text-gray-700 hover:text-green-600">Katalog Produk</button>
          </Link>
          <button className="text-gray-700 hover:text-green-600">Hubungi Kami</button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-500 text-white px-6 py-20 flex flex-col-reverse md:flex-row 
      items-center justify-between">
        <div className="text-center md:text-left md:w-1/2">
          <h1 className="text-4xl font-extrabold mb-4">Selamat datang, Admin!</h1>
          <p className="text-lg mb-6">Silakan login untuk mengelola sistem KlikApotek.</p>
          <button className="bg-white text-green-600 font-semibold py-2 px-6 rounded-full shadow hover:bg-gray-100 transition">
            Sini login dulu
          </button>
        </div>

        <div className="md:w-1/2 mb-10 md:mb-0">
          <img
            src="/img/Apoteker.png"
            alt="Admin Illustration"
            className="w-full h-auto max-w-md mx-auto drop-shadow-xl rounded-lg"
          />
        </div>
      </section>
    </div>
  );
}
