import React from 'react';
import { Link, useLocation } from 'react-router-dom'; // Import useLocation

const HeaderGuest = () => {
  const location = useLocation(); // Get the current location object

  // Helper function to determine if a link is active
  const isActive = (path) => {
    return location.pathname === path ? 'text-green-600 font-extrabold' : 'text-gray-700 hover:text-green-600';
  };

  return (
    <header className="bg-white shadow-md px-10 py-4 flex items-center justify-between sticky top-0 z-50 font-poppins">
      <div className="flex items-center space-x-4">
        {/* Adjusted image size and better alignment */}
        <img src="/img/LogoApotek.png" alt="KlikApotek Logo" className="h-12 w-12 object-contain" />
        <span className="text-2xl font-bold text-gray-800 tracking-tight">KlikApotek</span>
      </div>

      <nav className="flex space-x-7 text-lg"> {/* Increased spacing and font size */}
        <Link to="/" className={isActive('/')}>Beranda</Link>
        {/* Use Link for internal navigation, even for sections if possible,
            or ensure these IDs exist on the homepage.
            If '#about' etc. are on the SAME page as the current route, 'a href' is fine.
            If they lead to sections on the homepage from OTHER pages, 'Link to="/#about"' is better.
        */}
        <a href="#about" className={isActive('/#about')}>Tentang Kami</a>
        <Link to="/Product" className={isActive('/Product')}>Produk</Link>
        <a href="#Ulasan" className={isActive('/#Ulasan')}>Ulasan</a>
        <a href="#Artikel" className={isActive('/#Artikel')}>Artikel</a>
        <Link to="/HistoryPemesanan" className={isActive('/HistoryPemesanan')}>History Pemesanan</Link>
      </nav>
    </header>
  );
};

export default HeaderGuest;