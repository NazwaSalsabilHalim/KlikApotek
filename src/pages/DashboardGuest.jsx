import { BsFillBagCheckFill } from "react-icons/bs";
import React from "react";
import { Link } from "react-router-dom";

export default function DashboardPembeli() {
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
        </div>


        <div className="w-full md:w-1/2 flex justify-center md:justify-end">

        {/* Ilustrasi */}
        <div className="w-full md:w-1/2 flex justify-center ml-0 md:ml-0 lg:ml-0"> {/* Pastikan tidak ada margin kiri yang tidak diinginkan */}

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

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* Produk 1 */}
          <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            <h5 className="text-lg font-bold text-green-800 mb-3">Betadine</h5>
            <img
              src="/img/product/Betadine.jpg"
              alt="Betadine"
              className="w-full h-36 object-contain mb-4"
            />
            <p className="text-md text-gray-700 mb-4 font-semibold">Rp10.000</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition duration-200 text-sm font-medium">
                <BsFillBagCheckFill className="text-lg" />
                Tambah ke Keranjang
              </button>
            </div>
          </div>

          {/* Produk 2 */}
          <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            <h5 className="text-lg font-bold text-green-800 mb-3">Minyak Kayu Putih</h5>
            <img
              src="/img/product/MinyakKayuPutih.jpg"
              alt="Minyak Kayu Putih"
              className="w-full h-36 object-contain mb-4"
            />
            <p className="text-md text-gray-700 mb-4 font-semibold">Rp15.000</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition duration-200 text-sm font-medium">
                <BsFillBagCheckFill className="text-lg" />
                Tambah ke Keranjang
              </button>
            </div>
          </div>

          {/* Produk 3 */}
          <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            <h5 className="text-lg font-bold text-green-800 mb-3">Mylanta</h5>
            <img
              src="/img/product/Mylanta.jpeg"
              alt="Mylanta"
              className="w-full h-36 object-contain mb-4"
            />
            <p className="text-md text-gray-700 mb-4 font-semibold">Rp18.500</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition duration-200 text-sm font-medium">
                <BsFillBagCheckFill className="text-lg" />
                Tambah ke Keranjang
              </button>
            </div>
          </div>

          {/* Produk 4 */}
          <div className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition duration-300 transform hover:-translate-y-1">
            <h5 className="text-lg font-bold text-green-800 mb-3">Paracetamol</h5>
            <img
              src="/img/product/Paracetamol.png"
              alt="Paracetamol"
              className="w-full h-36 object-contain mb-4"
            />
            <p className="text-md text-gray-700 mb-4 font-semibold">Rp6.000</p>
            <div className="flex justify-center">
              <button className="bg-green-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition duration-200 text-sm font-medium">
                <BsFillBagCheckFill className="text-lg" />
                Tambah ke Keranjang
              </button>
            </div>
          </div>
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

      <section id="Ulasan" className="bg-gray-50 py-16 px-6 md:px-16 text-center">
        <h2 className="text-3xl font-extrabold text-gray-800 mb-12">Ulasan Pengguna KlikApotek</h2>


        <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Testimoni 1 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105">
            <p className="italic text-gray-700 mb-6 text-lg">“KlikApotek memudahkan saya membeli obat tanpa harus keluar rumah. Praktis dan cepat!”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4086/4086600.png"
                alt="Emilia Riska"
                className="w-16 h-16 rounded-full border-4 border-yellow-500 mb-3 shadow-md"
              />
              <h5 className="font-bold text-gray-900 text-lg">Emilia Riska</h5>
            </div>
          </div>

          {/* Testimoni 2 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105">
            <p className="italic text-gray-700 mb-6 text-lg">“Produk lengkap, harga terjangkau, dan pengiriman cepat. Saya puas dengan pelayanannya.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3070/3070620.png"
                alt="Robert Davis"
                className="w-16 h-16 rounded-full border-4 border-yellow-500 mb-3 shadow-md"
              />
              <h5 className="font-bold text-gray-900 text-lg">Robert Davis</h5>
            </div>
          </div>

          {/* Testimoni 3 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105">
            <p className="italic text-gray-700 mb-6 text-lg">“Sudah beberapa kali beli obat di KlikApotek. Cepat, aman, dan terpercaya.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/5615/5615842.png"
                alt="Michelle Smith"
                className="w-16 h-16 rounded-full border-4 border-yellow-500 mb-3 shadow-md"
              />
              <h5 className="font-bold text-gray-900 text-lg">Michelle Smith</h5>
            </div>
          </div>

          {/* Testimoni 4 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105">
            <p className="italic text-gray-700 mb-6 text-lg">“KlikApotek sangat membantu saat anak saya sakit di malam hari. Layanan cepat dan praktis.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4086/4086699.png"
                alt="Clara Wijaya"
                className="w-16 h-16 rounded-full border-4 border-yellow-500 mb-3 shadow-md"
              />
              <h5 className="font-bold text-gray-900 text-lg">Clara Wijaya</h5>
            </div>
          </div>

          {/* Testimoni 5 */}
          <div className="bg-gray-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 transform hover:scale-105">
            <p className="italic text-gray-700 mb-6 text-lg">“Sudah langganan sejak lama. KlikApotek selalu konsisten memberikan pelayanan terbaik.”</p>
            <div className="flex flex-col items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3070/3070695.png"
                alt="Budi Hartono"
                className="w-16 h-16 rounded-full border-4 border-yellow-500 mb-3 shadow-md"
              />
              <h5 className="font-bold text-gray-900 text-lg">Budi Hartono</h5>
            </div>
          </div>
          {/* Empty div for layout if needed, otherwise remove */}
          <div className="hidden lg:block"></div>
        </div>
      </section>

      {/* Blog & News Section */}

      <section className="py-16 px-6 md:px-16 bg-gray-50 text-gray-800">
        <h2 className="text-4xl font-extrabold text-center mb-12">Berita & Artikel Terbaru Kami</h2>

      <section id="Artikel" className="py-16 px-6 md:px-16 bg-gray-50 text-gray-800">
        <h2 className="text-3xl font-extrabold text-center mb-12">Our Latest News & Blogs</h2>


        <div className="max-w-screen-xl mx-auto grid md:grid-cols-3 gap-10">
          {/* Artikel Utama */}
          <div className="md:col-span-1 bg-white rounded-2xl shadow-lg hover:shadow-xl transition duration-300 p-5 flex flex-col">
            <img src="/img/blog1.png" alt="Artikel Utama" className="rounded-xl mb-5 w-full h-64 object-cover" />
            <div className="space-y-4 flex flex-col flex-grow">
              <div className="flex items-center space-x-3 text-sm text-gray-600">
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Admin</span>
                <span className="flex items-center gap-1 text-sm"><i className="fas fa-calendar-alt text-green-600"></i> 29 Jan, 2024</span>
              </div>
              <h3 className="text-xl font-bold leading-tight text-gray-900">
                PENGGOLONGAN OBAT DAN KEGUNAANNYA
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed flex-grow">
                Ada beberapa obat yang tidak dapat dibeli secara bebas, melainkan harus dengan resep dokter.
                Pemilihan obat harus sesuai dengan anjuran dokter karena tanpa penggunaan yang benar, obat bisa
                membahayakan nyawa.
              </p>
              <a
                href="https://unitkesehatan.ipb.ac.id/penggolongan-obat-dan-kegunaannya/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 bg-green-600 text-white text-sm px-5 py-2.5 rounded-lg hover:bg-green-700 transition font-medium text-center"
              >
                Baca Selengkapnya
              </a>
            </div>
          </div>

          {/* Artikel Lain */}
          <div className="md:col-span-2 space-y-8">
            {/* Card 1 */}
            <div className="flex flex-col sm:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <img src="/img/card1.jpg" alt="Tips Kesehatan" className="w-full sm:w-36 h-36 rounded-lg object-cover flex-shrink-0" />
              <div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-2">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Admin</span>
                  <span className="flex items-center gap-1 text-sm"><i className="fas fa-calendar-alt text-green-600"></i> 4 Mei, 2020</span>
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-2">Pentingnya Mengenal Kembali Jenis Obat Tradisional pada Masa Pandemik Covid-19</h4>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">Dalam masa pandemik COVID-19 ini makin banyak ditemukan adanya badan atau orang yang menyatakan telah menemukan obat tradisional untuk penanganan COVID-19</p>
                <a
                  href="https://farmasi.ugm.ac.id/pentingnya-mengenal-kembali-jenis-obat-tradisional-pada-masa-pandemik-covid-19/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white text-sm px-5 py-2.5 rounded-lg hover:bg-green-700 transition font-medium">
                  Baca Selengkapnya
                </a>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col sm:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <img src="/img/blog2.jpg" alt="Pasien Cerita" className="w-full sm:w-36 h-36 rounded-lg object-cover flex-shrink-0" />
              <div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-2">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Hillary Sekar Pawestri</span>
                  <span className="flex items-center gap-1 text-sm"><i className="fas fa-calendar-alt text-green-600"></i> 24 Maret, 2023</span>
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-2">25 Jenis Obat Menurut Klasifikasi Medis dan Sediaan</h4>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">Sebagian besar metode terapi atau penanganan medis hampir
                  tidak terlepas dari penggunaan obat-obatan. Pasalnya, setiap jenis obat memiliki peran penting
                  untuk mencegah, mengurangi, dan menyembuhkan berbagai jenis penyakit.</p>
                <a
                  href="https://hellosehat.com/obat-suplemen/jenis-obat/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white text-sm px-5 py-2.5 rounded-lg hover:bg-green-700 transition font-medium">
                  Baca Selengkapnya
                </a>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col sm:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">
              <img src="/img/card3.jpg" alt="Komunitas Kesehatan" className="w-full sm:w-36 h-36 rounded-lg object-cover flex-shrink-0" />
              <div>
                <div className="flex items-center space-x-3 text-sm text-gray-600 mb-2">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">Infokes</span>
                  <span className="flex items-center gap-1 text-sm"><i className="fas fa-calendar-alt text-green-600"></i> 30 Oct, 2023</span>
                </div>
                <h4 className="font-bold text-lg text-gray-900 mb-2">Mengenal Obat yang Bersumber dari Bahan Alam</h4>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">Di Indonesia penggunaan obat tradisional masih dipercaya oleh beberapa kalangan untuk mengobati berbagai macam penyakit.</p>
                <a
                  href="https://dinkes.kalbarprov.go.id/artikel/mengenal-obat-yang-bersumber-dari-bahan-alam/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 text-white text-sm px-5 py-2.5 rounded-lg hover:bg-green-700 transition font-medium">
                  Baca Selengkapnya
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}