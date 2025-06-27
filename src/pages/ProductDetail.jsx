import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import obatData from '../data/obat.json';


import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import obatData from '../data/obat.json';


import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient'; // Ensure correct path to your Supabase client


import {
  CalendarDays,
  PackageCheck,
  BookText,
  Pin,
  FlaskRound,
  Pill,
  FileText,
} from 'lucide-react';
import { BsFillBagCheckFill } from "react-icons/bs";


import { BsFillBagCheckFill } from "react-icons/bs";

const ProductDetail = () => {
  const { slug } = useParams();
  const product = obatData.find((item) => item.slug === slug);
  const navigate = useNavigate(); // Initialize navigate

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center text-red-500 font-semibold text-2xl p-8 bg-white rounded-lg shadow-md">
          Oops! Produk tidak ditemukan.
          <Link to="/Product" className="block mt-4 text-green-600 hover:underline text-lg">
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }


import { BsFillBagCheckFill } from "react-icons/bs"; // For Add to Cart button icon


const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = obatData.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center text-red-500 font-semibold text-2xl p-8 bg-white rounded-lg shadow-md">
          Oops! Produk tidak ditemukan.
          <Link to="/Product" className="block mt-4 text-green-600 hover:underline text-lg">
            Kembali ke Katalog
          </Link>
        </div>
      </div>
    );
  }

  // Produk lain dengan kategori yang sama, tidak termasuk produk saat ini
  const relatedProducts = obatData.filter(
    (item) => item.category === product.category && item.slug !== product.slug
  );

  // Navigasi ke halaman keranjang
  const handleAddToCartClick = () => {
    navigate('/keranjang');
  };



  // Produk lain dengan kategori yang sama, tidak termasuk produk saat ini
  const relatedProducts = obatData.filter(
    (item) => item.category === product.category && item.slug !== product.slug
  );

  // Handle Add to Cart (now just navigates)
  const handleAddToCartClick = () => {
    navigate('/keranjang'); // Redirect to Keranjang page
  };

  return (
    <div className="max-w-screen-xl mx-auto px-6 py-12 font-poppins antialiased bg-gray-50 min-h-screen">
      <Link
        to="/Product"
        className="inline-flex items-center text-green-600 hover:text-green-700 mb-8 transition-colors duration-200"
      >
        <svg
          className="w-5 h-5 mr-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        Kembali ke Katalog
      </Link>

      {/* Gambar & Info Singkat */}
      <div className="grid md:grid-cols-2 gap-10 bg-white shadow-2xl rounded-3xl p-8 mb-12 border border-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}



          src={product.imageUrl}
          alt={product.name}

          src={product.image_url || 'path/to/fallback/image.jpg'}  // Fallback image if image_url is missing
          alt={product.nama_obat}



          className="w-full h-96 object-contain rounded-2xl border border-gray-200 p-4 bg-white shadow-inner"
        />

        <div className="flex flex-col justify-between">
          <div className="space-y-5">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-green-800 leading-tight">{product.name}</h1>


            <h1 className="text-4xl lg:text-5xl font-extrabold text-green-800 leading-tight">{product.name}</h1>
            <p className="text-3xl font-bold text-gray-900">
              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(product.price)}
            </p>

            <button
              onClick={handleAddToCartClick} // <-- Pastikan onClick memanggil fungsi ini
              className="mt-auto px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm font-medium flex items-center gap-2"
            >

              <BsFillBagCheckFill className="text-lg" />
              Tambah ke Keranjang


            <h1 className="text-4xl lg:text-5xl font-extrabold text-green-800 leading-tight">{product.nama_obat}</h1>

            <p className="text-3xl font-bold text-gray-900">
              {new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0,
                maximumFractionDigits: 0,
              }).format(product.price)}
            </p>


            <button
              onClick={handleAddToCartClick}
              className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold py-3 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105 flex items-center gap-3"
            >

            <button className="bg-green-600 hover:bg-green-700 text-white text-lg font-semibold py-3 px-8 rounded-xl shadow-lg transition-all transform hover:scale-105 flex items-center gap-3">


              <BsFillBagCheckFill className="text-xl" />
              Tambahkan ke Keranjang

            </button>
            <div className="flex flex-wrap items-center gap-4 text-md text-gray-700 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <PackageCheck className="w-5 h-5 text-green-600" />
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                  {product.category}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="w-5 h-5 text-green-600" />
                <span>Tanggal Terbit: 24 Desember 2023</span>



                <span>Tanggal Terbit: 24 Desember 2023</span>

                <span>Tanggal Terbit: {product.date_published}</span> {/* Static date, consider making it dynamic */}


              </div>
            </div>
          </div>

          {/* Detail Obat */}
          <div className="bg-gray-50 shadow-inner rounded-3xl p-7 mt-10 space-y-7 border border-gray-200">
            <Section icon={<BookText className="text-green-600 w-6 h-6" />} title="Deskripsi Obat" content={product.deskripsi} />
            <Divider />
            <Section icon={<Pin className="text-green-600 w-6 h-6" />} title="Indikasi / Kegunaan" content={product.kegunaan} />
            <Divider />
            <Section icon={<FlaskRound className="text-green-600 w-6 h-6" />} title="Komposisi" content={product.komposisi} />
            <Divider />
            <Section icon={<Pill className="text-green-600 w-6 h-6" />} title="Dosis" content={product.dosis} />
            <Divider />
            <Section icon={<FileText className="text-green-600 w-6 h-6" />} title="Nomor Izin Edar (NIE)" content={product.nie} />



            <Section icon={<FileText className="text-green-600 w-6 h-6" />} title="Nomor Izin Edar (NIE)" content={product.nie} />

            <Section icon={<FileText className="text-green-600 w-6 h-6" />} title="Nomor Izin Edar (NIE)" content={product.NIE} />


          </div>
        </div>
      </div>

      {/* Produk Lainnya */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-3xl font-extrabold text-green-800 mb-6 text-center">
            🛍 Produk Lainnya di Kategori Ini
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7">
            {relatedProducts.map((item) => (
              <Link

                to={`/Product/${item.slug}`}
                key={item.slug}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
              >

                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-48 object-contain bg-gray-50 p-5 border-b border-gray-100"
                />
                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-bold text-green-700">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <p className="text-md font-semibold text-gray-800">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(item.price)}


                to={`/Product/${item.NIE}`} key={item.NIE}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">

                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-full h-48 object-contain bg-gray-50 p-5 border-b border-gray-100"
                />
                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-bold text-green-700">{item.name}</h3>
                  <p className="text-sm text-gray-600">{item.category}</p>
                  <p className="text-md font-semibold text-gray-800">

                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(item.price)}

                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(item.harga)}


                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Komponen Section Info
const Section = ({ title, content, icon }) => (
  <div>
    <div className="flex items-center gap-3 mb-2">
      {icon}
      <h2 className="text-xl font-bold text-green-700">{title}</h2>
    </div>
    <p className="text-md text-gray-800 leading-relaxed pl-9">



    <p className="text-md text-gray-800 leading-relaxed pl-9">

    <p className="text-md text-gray-800 leading-relaxed pl-9"> {/* Added padding to align with icon */}



      {content || <span className="text-gray-400 italic">Informasi belum tersedia</span>}
    </p>
  </div>
);

// Komponen Divider
const Divider = () => <hr className="border-t border-gray-200" />;

export default ProductDetail;