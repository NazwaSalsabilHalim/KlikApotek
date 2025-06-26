import React from 'react';

const FooterGuest = () => {
  return (
    <footer className="bg-green-900 text-white py-12 px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        {/* Brand & Sosial */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <img src="/img/LogoApotek.png" alt="KlikApotek Logo" className="h-10 w-10" />
            <span className="text-2xl font-bold">KlikApotek</span>
          </div>
          <p className="text-sm leading-relaxed mb-4">
            Platform pembelian obat online yang aman, terpercaya, dan praktis langsung dari apotek terdekat.
          </p>
          <div className="flex space-x-4 mt-2 text-white">
            <a href="#" aria-label="Facebook" className="hover:text-green-300 text-xl"><i className="fab fa-facebook"></i></a>
            <a href="#" aria-label="Twitter" className="hover:text-green-300 text-xl"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="YouTube" className="hover:text-green-300 text-xl"><i className="fab fa-youtube"></i></a>
          </div>
        </div>

        {/* Kontak */}
        <div>
          <h5 className="text-lg font-semibold mb-4">Hubungi Kami</h5>
          <ul className="space-y-2 text-sm">
            <li><i className="fas fa-map-marker-alt mr-2"></i> Jl. Apotek Sehat No.88, Pekanbaru</li>
            <li><i className="fas fa-phone mr-2"></i> +62 812 3456 7890</li>
            <li><i className="fas fa-envelope mr-2"></i> support@klikapotek.com</li>
          </ul>
        </div>

        {/* Navigasi */}
        <div>
          <h5 className="text-lg font-semibold mb-4">Navigasi</h5>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:underline">Tentang Kami</a></li>
            <li><a href="#" className="hover:underline">Layanan</a></li>
            <li><a href="#" className="hover:underline">Katalog Produk</a></li>
            <li><a href="#" className="hover:underline">Kontak</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-green-700 mt-12 pt-6 text-center text-sm">
        © 2025 KlikApotek. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterGuest;
