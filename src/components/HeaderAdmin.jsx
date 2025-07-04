import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const HeaderAdmin = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path
      ? 'text-green-600 font-extrabold'
      : 'text-gray-700 hover:text-green-600';
  };

  return (
    <header className="bg-white shadow-md px-10 py-4 flex items-center justify-between sticky top-0 z-50 font-poppins">
      <div className="flex items-center space-x-4">
        <img
          src="/img/LogoApotek.png"
          alt="KlikApotek Logo"
          className="h-12 w-12 object-contain"
        />
        <span className="text-2xl font-bold text-gray-800 tracking-tight">
          KlikApotek
        </span>
      </div>

      <nav className="flex space-x-7 text-lg">
        <Link to="/Admin" className={isActive('/Admin')}>Dashboard Admin</Link>
        <Link to="/KelolaObat" className={isActive('/KelolaObat')}>Kelola Obat</Link>
        <Link to="/KonfirmasiPemesanan" className={isActive('/KonfirmasiPemesanan')}>
          Konfirmasi Pemesanan
        </Link>
      </nav>
    </header>
  );
};

export default HeaderAdmin;