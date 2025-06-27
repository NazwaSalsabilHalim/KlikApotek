import React from 'react';
import { Link } from 'react-router-dom';

const HeaderGuest = () => {
  return (
    <header className="bg-white shadow-md px-10 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center space-x-4">
        <img src="/img/LogoApotek.png" alt="KlikApotek Logo" className="h-30 w-30" />
        <span className="text-2xl font-bold text-black-800">KlikApotek</span>
      </div>

      <nav className="flex space-x-6">
        <Link to="/" className="text-green-600 font-extrabold">Beranda</Link>
        <a href="#about" className="text-black-700">Tentang Kami</a>
        <a href="/Product" className="text-black-700">Produk</a>
        <a href="#Ulasan" className="text-black-700">Ulasan</a>
        <a href="#Artikel" className="text-black-700">Artikel</a>
        <a href="/HistoryPemesanan" className="text-black-700">HistoryPemesanan</a>
      </nav>
    </header>
  );
};

export default HeaderGuest;
