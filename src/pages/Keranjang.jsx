import React from 'react';
import { Link } from 'react-router-dom';

const Keranjang = () => {
  // Saat ini, komponen ini hanya menampilkan keranjang yang kosong.
  // Logika untuk menambahkan, menghapus, dan menghitung total barang
  // akan diimplementasikan nanti menggunakan Context API atau Redux.

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 font-poppins antialiased">
      <div className="max-w-screen-lg mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Keranjang Belanja Anda</h2>

        {/* Bagian ini akan selalu terlihat karena keranjang belum diisi dengan item nyata */}
        <div className="text-center py-10">
          <p className="text-xl text-gray-600 mb-6">Keranjang Anda masih kosong.</p>
          <Link to="/Product" className="inline-block px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors duration-200 text-lg shadow-md">
            Mulai Belanja Sekarang
          </Link>
        </div>

        {/*
          Ketika Anda nanti mengintegrasikan logika keranjang (misalnya dengan CartContext),
          Anda akan menambahkan kembali bagian untuk menampilkan item, total,
          dan tombol "Kosongkan Keranjang" dan "Lanjutkan ke Pembayaran" di sini.
        */}
      </div>
    </div>
  );
};

export default Keranjang;