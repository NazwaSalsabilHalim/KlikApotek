import { BsFillBagCheckFill } from "react-icons/bs";
import React from "react";
import { Link } from "react-router-dom";

export default function DashboardGuest() {
  return (
    <div className="min-h-screen bg-gray-50 font-poppins antialiased overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-green-50 py-12 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between mb-16">
        <div className="max-w-xl text-center md:text-left mb-8 md:mb-0 md:pr-8">
          <h2 className="text-4xl font-extrabold text-green-900 mb-4 leading-tight">
            “Solusi Mudah & Aman untuk Kebutuhan Obat Anda”
          </h2>
          <p className="text-gray-700 text-lg mb-6">
            KlikApotek adalah platform apotek digital yang menghadirkan kemudahan dalam membeli obat dan produk kesehatan secara online. Kami berkomitmen memberikan layanan cepat, produk terpercaya, dan pengalaman berbelanja yang nyaman di mana pun Anda berada.
          </p>
        </div>
        <div className="w-full md:w-1/2 flex justify-center md:justify-end">
          <img
            src="/img/bg.png"
            alt="Ilustrasi Edukasi Kesehatan"
            className="w-80 h-auto animate-fade-in-up"
          />
        </div>
      </section>

      {/* Tentang Kami */}
      <section className="max-w-screen-xl mx-auto py-20 px-6 md:px-16 bg-white rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-center mt-16 mb-12">
        <div className="flex-shrink-0 md:pr-12 mb-8 md:mb-0">
          <img
            src="/img/Pills.jpg"
            alt="Tentang Kami"
            className="w-full max-w-sm rounded-3xl shadow-2xl transition-transform duration-300 ease-in-out hover:scale-105"
          />
        </div>
        <div className="md:w-1/2 text-gray-700 text-justify">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6 border-l-4 border-green-500 pl-4">
            Tentang Kami KlikApotek
          </h2>
          <p className="mb-5 text-lg leading-relaxed tracking-wide">
            <span className="font-semibold text-green-600">KlikApotek</span> adalah platform digital terpercaya yang menghadirkan solusi lengkap untuk kebutuhan kesehatan Anda. Kami berkomitmen menyediakan produk medis dan farmasi berkualitas tinggi dengan harga terjangkau, serta pengalaman belanja yang aman, nyaman, dan efisien.
          </p>
          <p className="text-lg leading-relaxed tracking-wide">
            Sebagai apotek online modern, KlikApotek menjembatani masyarakat dengan berbagai pilihan obat, alat kesehatan, dan produk gaya hidup sehat yang dikurasi langsung dari sumber terpercaya dan apotek resmi. Kami percaya bahwa akses terhadap produk kesehatan harus mudah, cepat, dan merata di seluruh wilayah Indonesia.
          </p>
        </div>
      </section>

      {/* Produk Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-16 text-center">
        <h4 className="text-sm text-green-600 font-bold mb-2 uppercase tracking-widest">Katalog Produk Unggulan</h4>
        <h2 className="text-4xl font-extrabold text-gray-800 mb-12">Temukan Obat Pilihan Anda di KlikApotek</h2>
        <div className="max-w-screen-xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { name: "Betadine", price: "Rp10.000", image: "/img/product/Betadine.jpg" },
            { name: "Minyak Kayu Putih", price: "Rp15.000", image: "/img/product/MinyakKayuPutih.jpg" },
            { name: "Mylanta", price: "Rp18.500", image: "/img/product/Mylanta.jpeg" },
            { name: "Paracetamol", price: "Rp6.000", image: "/img/product/Paracetamol.png" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition duration-300 transform hover:-translate-y-1"
            >
              <h5 className="text-lg font-bold text-green-800 mb-3">{item.name}</h5>
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-36 object-contain mb-4"
              />
              <p className="text-md text-gray-700 mb-4 font-semibold">{item.price}</p>
              <div className="flex justify-center">
                <button className="bg-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition duration-200 text-sm font-medium">
                  <BsFillBagCheckFill className="text-lg" />
                  Tambah ke Keranjang
                </button>
              </div>
            </div>
          ))}
        </div>
        <Link to="/Product">
          <button className="mt-12 text-green-700 font-semibold text-lg hover:underline hover:text-green-800 transition duration-200">
            Lihat semua produk →
          </button>
        </Link>
      </section>

      {/* Ulasan Section */}
      <section className="bg-white py-16 px-6 md:px-16 text-center mb-12">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-12">Apa Kata Mereka Tentang KlikApotek?</h2>
        {/* Testimoni Grid */}
        {/* ... you can place the testimonial grid here ... */}
      </section>

      {/* Blog & News Section */}
      <section className="py-16 px-6 md:px-16 bg-gray-50 text-gray-800">
        <h2 className="text-4xl font-extrabold text-center mb-12">Berita & Artikel Terbaru Kami</h2>
        {/* Blog and news cards here */}
      </section>
    </div>
  );
}
