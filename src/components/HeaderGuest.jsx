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
        <Link to="/about" className="text-black-700">Tentang Kami</Link>
        <Link to="/products" className="text-black-700">Katalog Produk</Link>
        <Link to="/contact" className="text-black-700">Hubungi Kami</Link>
      </nav>
    </header>
  );
};

export default HeaderGuest;
