import { BsFillBagCheckFill } from "react-icons/bs";
import React from 'react';
import { Link } from 'react-router-dom';

export default function DashboardPembeli() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-green-50 py-12 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between rounded-xl shadow-md">

        {/* Hero Section Content */}
        <div className="max-w-xl md:mb-0 mr-0 md:mr-0 lg:mr-0"> {/* Hapus mb-8, pastikan tidak ada margin kanan yang tidak diinginkan */}
          <h2 className="text-3xl font-extrabold text-green-900 mb-4 leading-snug">
            “Solusi Mudah & Aman untuk Kebutuhan Obat Anda”
          </h2>
          <p className="text-black-700 mb-6" style={{ textAlign: 'justify' }}>
            KlikApotek adalah platform apotek digital yang menghadirkan kemudahan dalam membeli obat dan produk kesehatan secara online.
            Tak perlu lagi antre atau khawatir kehabisan stok, semua kebutuhan kesehatan Anda kini hanya dalam genggaman, kapan pun dan di mana pun.**
            Kami berkomitmen memberikan layanan cepat, produk terpercaya, dan pengalaman berbelanja yang nyaman di mana pun Anda berada.
          </p>
          <a
            href="https://unitkesehatan.ipb.ac.id/penggolongan-obat-dan-kegunaannya/"
            target="_blank"
            rel="noopener noreferrer">
          </a>
        </div>

        {/* Ilustrasi */}
        <div className="w-full md:w-1/2 flex justify-center ml-0 md:ml-0 lg:ml-0"> {/* Pastikan tidak ada margin kiri yang tidak diinginkan */}
          <img
            src="/img/bg.png" // Ganti dengan gambar kapsul seperti yang kamu lampirkan
            alt="Ilustrasi Edukasi Kesehatan"
            className="w-80 h-auto"
          />
        </div>
      </section>

      {/* Tentang Kami */}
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
      <section id="Ulasan" className="bg-gray-50 py-16 px-6 md:px-16 text-center">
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

          {/* Testimoni 2 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
            <p className="italic text-gray-600 mb-6">“Produk lengkap, harga terjangkau, dan pengiriman cepat. Saya puas dengan pelayanannya.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3070/3070620.png"
                alt="Robert Davis"
                className="w-14 h-14 rounded-full border-2 border-yellow-400 mb-2"
              />
              <h5 className="font-bold text-gray-800">Robert Davis</h5>
            </div>
          </div>

          {/* Testimoni 3 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
            <p className="italic text-gray-600 mb-6">“Sudah beberapa kali beli obat di KlikApotek. Cepat, aman, dan terpercaya.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/5615/5615842.png"
                alt="Michelle Smith"
                className="w-14 h-14 rounded-full border-2 border-yellow-400 mb-2"
              />
              <h5 className="font-bold text-gray-800">Michelle Smith</h5>
            </div>
          </div>

          {/* Testimoni 4 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
            <p className="italic text-gray-600 mb-6">“KlikApotek sangat membantu saat anak saya sakit di malam hari. Layanan cepat dan praktis.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4086/4086699.png"
                alt="Clara Wijaya"
                className="w-14 h-14 rounded-full border-2 border-yellow-400 mb-2"
              />
              <h5 className="font-bold text-gray-800">Clara Wijaya</h5>
            </div>
          </div>

          {/* Testimoni 5 */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition">
            <p className="italic text-gray-600 mb-6">“Sudah langganan sejak lama. KlikApotek selalu konsisten memberikan pelayanan terbaik.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3070/3070695.png"
                alt="Budi Hartono"
                className="w-14 h-14 rounded-full border-2 border-yellow-400 mb-2"
              />
              <h5 className="font-bold text-gray-800">Budi Hartono</h5>
            </div>
          </div>
        </div>
      </section>

      {/* Blog & News Section */}
      <section id="Artikel" className="py-16 px-6 md:px-16 bg-gray-50 text-gray-800">
        <h2 className="text-3xl font-extrabold text-center mb-12">Our Latest News & Blogs</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Artikel Utama */}
          <div className="md:col-span-1">
            <img src="/img/blog1.png" alt="Artikel Utama" className="rounded-xl mb-4 w-full h-64 object-cover" />
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">Admin</span>
                <span className="flex items-center gap-1"><i className="fas fa-calendar-alt"></i> 29 Jan, 2024</span>
              </div>
              <h3 className="text-xl font-semibold leading-tight">
                PENGGOLONGAN OBAT DAN KEGUNAANNYA
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Ada beberapa obat yang tidak dapat dibeli secara bebas, melainkan harus dengan resep dokter.
                Pemilihan obat harus sesuai dengan anjuran dokter karena tanpa penggunaan yang benar, obat bisa
                membahayakan nyawa.
              </p>
              <a
                href="https://unitkesehatan.ipb.ac.id/penggolongan-obat-dan-kegunaannya/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 bg-green-600 text-white text-sm px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Artikel Lain */}
          <div className="md:col-span-2 space-y-6">
            {/* Card 1 */}
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow">
              <img src="/img/card1.jpg" alt="Tips Kesehatan" className="w-28 h-28 rounded-lg object-cover" />
              <div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-1">
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">Admin</span>
                  <span className="flex items-center gap-1"><i className="fas fa-calendar-alt"></i> 4 Mei, 2020</span>
                </div>
                <h4 className="font-semibold">Pentingnya Mengenal Kembali Jenis Obat Tradisional pada Masa Pandemik Covid-19</h4>
                <p className="text-sm text-gray-600">Dalam masa pandemik COVID-19 ini makin banyak ditemukan adanya badan atau orang yang menyatakan telah menemukan obat tradisional untuk penanganan COVID-19</p>
                <a
                  href="https://farmasi.ugm.ac.id/pentingnya-mengenal-kembali-jenis-obat-tradisional-pada-masa-pandemik-covid-19/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 bg-green-600 text-white text-sm px-4 py-2 rounded hover:bg-green-700 transition">
                  Read More
                </a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow">
              <img src="/img/blog2.jpg" alt="Pasien Cerita" className="w-28 h-28 rounded-lg object-cover" />
              <div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-1">
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">Hillary Sekar Pawestri</span>
                  <span className="flex items-center gap-1"><i className="fas fa-calendar-alt"></i> 24 Maret, 2023</span>
                </div>
                <h4 className="font-semibold">25 Jenis Obat Menurut Klasifikasi Medis dan Sediaan</h4>
                <p className="text-sm text-gray-600">Sebagian besar metode terapi atau penanganan medis hampir
                  tidak terlepas dari penggunaan obat-obatan. Pasalnya, setiap jenis obat memiliki peran penting
                  untuk mencegah, mengurangi, dan menyembuhkan berbagai jenis penyakit.</p>
                <a
                  href="https://hellosehat.com/obat-suplemen/jenis-obat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 bg-green-600 text-white text-sm px-4 py-2 rounded hover:bg-green-700 transition">
                  Read More
                </a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex gap-4 items-start bg-white p-4 rounded-lg shadow">
              <img src="/img/card3.jpg" alt="Komunitas Kesehatan" className="w-28 h-28 rounded-lg object-cover" />
              <div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-1">
                  <span className="bg-green-100 text-green-600 px-2 py-1 rounded-full text-xs font-medium">Infokes</span>
                  <span className="flex items-center gap-1"><i className="fas fa-calendar-alt"></i> 30 Oct, 2023</span>
                </div>
                <h4 className="font-semibold">Mengenal Obat yang Bersumber dari Bahan Alam</h4>
                <p className="text-sm text-gray-600">Di Indonesia penggunaan obat tradisional masih dipercaya oleh beberapa kalangan untuk mengobati berbagai macam penyakit.</p>
                <a
                  href="https://dinkes.kalbarprov.go.id/artikel/mengenal-obat-yang-bersumber-dari-bahan-alam/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-2 bg-green-600 text-white text-sm px-4 py-2 rounded hover:bg-green-700 transition">
                  Read More
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
