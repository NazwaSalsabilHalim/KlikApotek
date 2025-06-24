import React from 'react';

export default function DashboardGuest() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md py-4 px-8 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="text-2xl font-bold text-grey-600">KlikApotek</div>
        </div>

        {/* Search Bar and Profile */}
        <div className="flex-grow mx-8">
          <input
            type="text"
            placeholder="Search medicine, medical products"
            className="p-2 border rounded-md"
          />
          <div className="flex items-center space-x-4">
            <button>
              <i className="fas fa-user"></i> {/* Replace with an icon */}
            </button>
            <button>
              <i className="fas fa-shopping-cart"></i> {/* Replace with an icon */}
            </button>
          </div>
        </div>

        {/* Category Buttons */}
        <div className="ml-auto flex space-x-6">
          <button className="text-gray-700">Beranda</button>
          <button className="text-gray-700">Tentang Kami</button>
          <button className="text-gray-700">Katalog Product</button>
          <button className="text-gray-700">Hubungi Kami</button>
       
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-green-600 text-white py-16 px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="text-center md:text-left md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">Your Prescription for Affordable Health Solutions!</h1>
          <p className="text-xl mb-6">
            Elevate your health journey with exclusive discounts and unparalleled convenience. Your path to well-being starts here, where every purchase is a prescription for savings.
          </p>
          <button className="bg-white text-green-600 py-2 px-6 rounded-md">Start Shopping</button>
        </div>
        <div className="md:w-1/2 mt-8 md:mt-0">
          <img src="/img/Apoteker.png" alt="Medico Store" className="w-full h-auto max-w-xl mx-auto" />
        </div>
      </section>

      {/* Carousel or Product Section (Optional) */}
      {/* Add your product carousel or another section here */}
    </div>
  );
}
