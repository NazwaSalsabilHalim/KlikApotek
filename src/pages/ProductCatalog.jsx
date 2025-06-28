import React, { useState, useEffect } from 'react';
import { FaHeadSideVirus, FaEyeDropper } from "react-icons/fa";
import { GiMedicines, GiStomach } from "react-icons/gi";
import { MdOutlineLocalFireDepartment } from "react-icons/md";
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';  // Ensure the Supabase client is set up

const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');

  // Categories for filtering products (using id_kategori from the database)
  const categories = [
    { label: 'Semua', value: 'Semua', icon: null },
    { label: 'Kepala', value: 1, icon: <FaHeadSideVirus className="text-xl mr-2" /> },
    { label: 'Batuk & Flu', value: 2, icon: <GiMedicines className="text-xl mr-2" /> },
    { label: 'Demam', value: 3, icon: <MdOutlineLocalFireDepartment className="text-xl mr-2" /> },
    { label: 'Mata', value: 4, icon: <FaEyeDropper className="text-xl mr-2" /> },
    { label: 'Pencernaan', value: 5, icon: <GiStomach className="text-xl mr-2" /> },
  ];

  // Fetch products from Supabase when the component mounts
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase.from('obat').select('*');
        if (error) {
          console.error('Error fetching products:', error);
        } else {
          setProducts(data);  // Store the fetched data in the state
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      }
    };

    fetchProducts();
  }, []);  // Run only once when the component mounts

  // Filter products based on category and search term
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === 'Semua' || product.id_kategori === selectedCategory;

    const matchSearch = product.nama_obat
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center bg-white p-4 shadow-sm rounded-md">
        <div className="text-2xl font-bold text-green-600">KlikApotek</div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mt-4 md:mt-0 p-2 w-full md:w-1/2 border border-gray-300 rounded-md"
          placeholder="Cari obat..."
        />
      </header>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto mt-6 flex flex-wrap justify-center gap-4">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedCategory(cat.value)}
            className={`flex items-center px-4 py-2 rounded-md shadow transition font-medium ${selectedCategory === cat.value
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-600 hover:bg-green-100 hover:text-green-600'
              }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 p-4 rounded-xl shadow-md flex flex-col items-center text-center hover:shadow-lg transition"
            >
              <img
                src={product.image_url || 'https://via.placeholder.com/150'}
                alt={product.nama_obat}
                className="w-full h-40 object-contain mb-4"
              />
              {/* Use NIE in the link */}
              <Link
                to={`/Product/${product.NIE}`}  // Use NIE for the product link
                className="text-md font-semibold text-green-600 hover:underline"
              >
                {product.nama_obat}
              </Link>
              <button className="mt-4 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <div className="text-center col-span-full text-gray-500 mt-10">
            Tidak ada produk ditemukan.
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCatalog;
