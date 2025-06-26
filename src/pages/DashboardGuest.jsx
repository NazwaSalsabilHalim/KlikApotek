import React from 'react';

export default function DashboardGuest() {
  return (
    <div className="min-h-screen bg-gray-50">
    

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
