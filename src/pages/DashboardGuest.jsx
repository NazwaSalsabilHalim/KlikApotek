import { BsFillBagCheckFill } from "react-icons/bs";
import React from 'react';
import { Link } from 'react-router-dom';

export default function DashboardPembeli() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-50 py-12 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between rounded-xl shadow-md">
        <div className="max-w-xl mb-8 md:mb-0">
          <h2 className="text-3xl font-extrabold text-green-900 mb-4 leading-snug">
            “Solusi Mudah & Aman untuk Kebutuhan Obat Anda”
          </h2>
          <p className="text-black-700 mb-6">
            KlikApotek adalah platform apotek digital yang menghadirkan kemudahan dalam membeli obat dan produk kesehatan secara online.
            Kami berkomitmen memberikan layanan cepat, produk terpercaya, dan pengalaman berbelanja yang nyaman di mana pun Anda berada.
          </p>
        </div>
        <div className="w-full md:w-1/2 flex justify-center">
          <img
            src="/img/bg.png"
            alt="Ilustrasi Edukasi Kesehatan"
            className="w-80 h-auto"
          />
        </div>
      </section>

      {/* Tentang Kami Section */}
      <section id="about" className="py-20 px-6 md:px-16 bg-white flex flex-col md:flex-row items-center justify-center">
        <div className="flex-shrink-0 md:pr-8">
          <img
            src="/img/Pills.jpg"
            alt="Tentang Kami"
            className="w-full max-w-sm rounded-xl shadow-lg"
          />
        </div>
        <div className="md:w-1/2 text-gray-700 text-justify mt-8 md:mt-0">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-6 border-l-4 border-green-500 pl-4">
            Tentang Kami KlikApotek
          </h2>
          <p className="mb-5 leading-relaxed tracking-wide">
            <span className="font-semibold text-green-600">KlikApotek</span> adalah platform digital terpercaya yang menghadirkan
            solusi lengkap untuk kebutuhan kesehatan Anda. Kami berkomitmen menyediakan produk medis dan farmasi
            berkualitas tinggi dengan harga terjangkau, serta pengalaman belanja yang aman, nyaman, dan efisien.
          </p>
          <p className="mb-6 leading-relaxed tracking-wide">
            Sebagai apotek online modern, KlikApotek menjembatani masyarakat dengan berbagai pilihan obat, alat kesehatan,
            dan produk gaya hidup sehat yang dikurasi langsung dari sumber terpercaya dan apotek resmi. Kami percaya bahwa
            akses terhadap produk kesehatan harus mudah, cepat, dan merata di seluruh wilayah Indonesia.
          </p>
        </div>
      </section>

      {/* Produk Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-16 text-center">
        <h4 className="text-sm text-green-500 font-bold mb-2 uppercase tracking-widest">Katalog Produk</h4>
        <h2 className="text-3xl font-extrabold text-gray-800 mb-12">Selamat Datang di Katalog Produk KlikApotek</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Produk 1 */}
          <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300">
            <h5 className="text-md font-bold text-green-700 mb-2">Betadine</h5>
            <img
              src="/img/product/Betadine.jpg"
              alt="Betadine"
              className="w-full h-32 object-contain mb-3"
            />
            <p className="text-sm text-black-600 mb-3">Rp10.000</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-4 py-1 rounded flex items-center gap-2 hover:bg-green-700 transition duration-200">
                <BsFillBagCheckFill className="text-lg" />
                Add to Cart
              </button>
            </div>
          </div>

          {/* Produk 2 */}
          <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300">
            <h5 className="text-md font-bold text-green-700 mb-2">Minyak Kayu Putih</h5>
            <img
              src="/img/product/MinyakKayuPutih.jpg"
              alt="Minyak Kayu Putih"
              className="w-full h-32 object-contain mb-3"
            />
            <p className="text-sm text-black-600 mb-3">Rp15.000</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-4 py-1 rounded flex items-center gap-2 hover:bg-green-700 transition duration-200">
                <BsFillBagCheckFill className="text-lg" />
                Add to Cart
              </button>
            </div>
          </div>

          {/* Produk 3 */}
          <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300">
            <h5 className="text-md font-bold text-green-700 mb-2">Mylanta</h5>
            <img
              src="/img/product/Mylanta.jpeg"
              alt="Mylanta"
              className="w-full h-32 object-contain mb-3"
            />
            <p className="text-sm text-black-600 mb-3">Rp18.500</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-4 py-1 rounded flex items-center gap-2 hover:bg-green-700 transition duration-200">
                <BsFillBagCheckFill className="text-lg" />
                Add to Cart
              </button>
            </div>
          </div>

          {/* Produk 4 */}
          <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition duration-300">
            <h5 className="text-md font-bold text-green-700 mb-2">Paracetamol</h5>
            <img
              src="/img/product/Paracetamol.png"
              alt="Paracetamol"
              className="w-full h-32 object-contain mb-3"
            />
            <p className="text-sm text-black-600 mb-3">Rp6.000</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-4 py-1 rounded flex items-center gap-2 hover:bg-green-700 transition duration-200">
                <BsFillBagCheckFill className="text-lg" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>

        <Link to="/Product">
          <button className="mt-10 text-green-600 font-semibold hover:underline">
            Lihat semua →
          </button>
        </Link>
      </section>

      {/* Ulasan Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-12">Ulasan Pengguna KlikApotek</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Testimoni 1 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
            <p className="italic text-gray-600 mb-6">“KlikApotek memudahkan saya membeli obat tanpa harus keluar rumah. Praktis dan cepat!”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4086/4086600.png"
                alt="Emilia Riska"
                className="w-14 h-14 rounded-full border-2 border-yellow-400 mb-2"
              />
              <h5 className="font-bold text-gray-800">Emilia Riska</h5>
            </div>
          </div>

          {/* Additional testimonials here */}
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 px-6 md:px-16 bg-gray-50 text-gray-800">
        <h2 className="text-3xl font-extrabold text-center mb-12">Our Latest News & Blogs</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Articles go here */}
        </div>
      </section>
    </div>
  );
}
