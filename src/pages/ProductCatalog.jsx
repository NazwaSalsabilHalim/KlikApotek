import React, { useState } from 'react';


import { Link, useNavigate } from 'react-router-dom';

import obatData from '../data/obat.json';
import { FaHeadSideVirus, FaEyeDropper } from "react-icons/fa";
import { GiMedicines, GiStomach } from "react-icons/gi";
import { MdOutlineLocalFireDepartment } from "react-icons/md";
import { BsFillBagCheckFill } from "react-icons/bs";


import { BsFillBagCheckFill } from "react-icons/bs";
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate


import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';  // Ensure the Supabase client is set up



const ProductCatalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  const navigate = useNavigate();

  const navigate = useNavigate(); // Initialize navigate


  const categories = [
    { label: 'Semua', icon: null },
    { label: 'Kepala', icon: <FaHeadSideVirus className="text-xl mr-2" /> },
    { label: 'Batuk & Flu', icon: <GiMedicines className="text-xl mr-2" /> },
    { label: 'Demam', icon: <MdOutlineLocalFireDepartment className="text-xl mr-2" /> },
    { label: 'Mata', icon: <FaEyeDropper className="text-xl mr-2" /> },
    { label: 'Pencernaan', icon: <GiStomach className="text-xl mr-2" /> },
  ];


  // Filter by category and search term

  // Filter produk berdasarkan kategori & pencarian

  const filteredProducts = obatData.filter((product) => {
    const matchCategory =
      selectedCategory === 'Semua' || product.category === selectedCategory;

    const matchSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });


  // Handle klik tombol keranjang (sementara hanya redirect)
  const handleAddToCartClick = () => {
    navigate('/keranjang');

  // Handle Add to Cart (now just navigates)
  const handleAddToCartClick = () => {
    navigate('/keranjang'); // Redirect to Keranjang page

  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 font-poppins antialiased">
      {/* Header */}
      <header className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between items-center bg-white p-6 shadow-lg rounded-xl mb-8">
        <Link to="/" className="text-3xl font-bold text-green-700 mb-4 md:mb-0 hover:text-green-800 transition">
          KlikApotek
        </Link>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-3 w-full md:w-1/2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
          placeholder="Cari obat atau kategori..."
        />
      </header>


      {/* Filter Kategori */}

      {/* Category Filter */}

      <div className="max-w-screen-xl mx-auto mt-6 flex flex-wrap justify-center gap-3 md:gap-4 mb-10">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(cat.label)}
            className={`flex items-center px-5 py-2.5 rounded-full shadow-md transition-all font-medium text-sm
              ${selectedCategory === cat.label
                ? 'bg-green-600 text-white transform scale-105'
                : 'bg-white text-gray-700 hover:bg-green-100 hover:text-green-700'
              }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>


      {/* Grid Produk */}

      {/* Product Grid */}

      <div className="max-w-screen-xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 p-6 rounded-2xl shadow-lg flex flex-col items-center text-center hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-contain mb-5"



                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-contain mb-5"

                src={product.image_url || 'https://via.placeholder.com/150'}
                alt={product.nama_obat}
                className="w-full h-40 object-contain mb-4"



              />
              <Link
                to={`/Product/${product.slug}`}
                className="text-lg font-bold text-green-700 hover:text-green-800 hover:underline mb-2"



                to={`/Product/${product.slug}`}
                className="text-lg font-bold text-green-700 hover:text-green-800 hover:underline mb-2"

                to={`/Product/${product.NIE}`}  // Use NIE for the product link
                className="text-md font-semibold text-green-600 hover:underline"



              >
                {product.name}
              </Link>
              <p className="text-gray-600 mb-4 text-sm">{product.category}</p>
              <button

                onClick={handleAddToCartClick}

                onClick={handleAddToCartClick} // Just navigate now

                className="mt-auto px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium flex items-center gap-2"
              >
                <BsFillBagCheckFill className="text-lg" />
                Tambah ke Keranjang
              </button>
            </div>
          ))
        ) : (
          <div className="text-center col-span-full text-gray-500 text-xl font-medium mt-10">
            Produk tidak ditemukan untuk kategori atau pencarian ini.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCatalog;