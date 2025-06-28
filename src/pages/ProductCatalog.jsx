import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeadSideVirus, FaEyeDropper } from "react-icons/fa";
import { GiMedicines, GiStomach } from "react-icons/gi";
import { MdOutlineLocalFireDepartment } from "react-icons/md";
import { supabase } from '../supabaseClient';  // Pastikan Supabase client sudah diatur
import { Link } from 'react-router-dom'; // Pastikan Link di-import

const ProductCatalog = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);  // State untuk menyimpan user
  const navigate = useNavigate();

  // Kategori produk untuk filter
  const categories = [
    { label: 'Semua', value: 'Semua', icon: null },
    { label: 'Kepala', value: 1, icon: <FaHeadSideVirus className="text-xl mr-2" /> },
    { label: 'Batuk & Flu', value: 2, icon: <GiMedicines className="text-xl mr-2" /> },
    { label: 'Demam', value: 3, icon: <MdOutlineLocalFireDepartment className="text-xl mr-2" /> },
    { label: 'Mata', value: 4, icon: <FaEyeDropper className="text-xl mr-2" /> },
    { label: 'Pencernaan', value: 5, icon: <GiStomach className="text-xl mr-2" /> },
  ];

  // Mengambil data produk dari Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase.from('obat').select('*');
        if (error) {
          console.error('Error fetching products:', error);
        } else {
          setProducts(data);
        }
      } catch (err) {
        console.error('Unexpected error:', err);
      }
    };

    fetchProducts();
  }, []);

  // Mengambil data user setelah session berhasil diambil
  useEffect(() => {
    const fetchUser = async () => {
      const { data: session, error } = await supabase.auth.getSession();
      if (error) {
        console.error('Error fetching session:', error);
        setUser(null);
      } else {
        if (session?.user) {
          setUser(session.user);  // Set user setelah session berhasil diambil
        }
      }

      // Listen for auth state changes (login/logout)
      const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser(session.user);
        } else {
          setUser(null);
        }
      });

      return () => {
        authListener?.unsubscribe(); // Clean up the listener when the component unmounts
      };
    };

    fetchUser();
  }, []);

  // Filter produk berdasarkan kategori dan pencarian
  const filteredProducts = products.filter((product) => {
    const matchCategory = selectedCategory === 'Semua' || product.id_kategori === selectedCategory;
    const matchSearch = product.nama_obat.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Fungsi untuk menambahkan produk ke keranjang
  const addToCart = async (product) => {
    if (!user) {
      console.error('User is not logged in');
      alert('Anda harus login terlebih dahulu!');
      return;
    }

    const userId = user.id;  // Ambil user.id yang benar
    console.log('User ID:', userId);  // Debugging: Pastikan user_id yang didapatkan benar

    // Pastikan user.id valid
    if (!userId) {
      alert('User ID tidak ditemukan!');
      return;
    }

    // Cek apakah produk sudah ada di keranjang
    try {
      const { data, error } = await supabase
        .from('user_cart')
        .select('*')
        .eq('user_id', userId)  // Memastikan kita memfilter berdasarkan user_id
        .eq('product_id', product.id_obat)  // Memastikan kita memfilter berdasarkan product_id
        .maybeSingle();  // Menggunakan maybeSingle() untuk menangani lebih dari satu atau tidak ada hasil

      if (error) {
        console.error('Error checking if product exists in cart:', error.message);
        alert('Terjadi kesalahan saat mengecek keranjang!');
        return;
      }

      if (data) {
        // Jika produk sudah ada, update kuantitasnya
        const updatedQuantity = data.quantity + 1;
        const { error: updateError } = await supabase
          .from('user_cart')
          .update({ quantity: updatedQuantity })
          .eq('id', data.id);

        if (updateError) {
          console.error('Error updating product quantity:', updateError.message);
          alert('Terjadi kesalahan saat mengupdate kuantitas!');
          return;
        }
      } else {
        // Jika produk belum ada, tambahkan ke keranjang dengan user_id yang benar
        const { error: insertError } = await supabase
          .from('user_cart')
          .insert([{ user_id: userId, product_id: product.id_obat, quantity: 1 }]);  // Pastikan user_id benar

        if (insertError) {
          console.error('Error adding product to cart:', insertError.message);
          alert('Terjadi kesalahan saat menambahkan produk ke keranjang!');
          return;
        }
      }

      navigate('/keranjang'); // Navigasi ke halaman keranjang setelah produk ditambahkan
    } catch (err) {
      console.error('Unexpected error while adding to cart:', err.message);
      alert('Terjadi kesalahan tak terduga!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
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

      <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id_obat} // Menggunakan id_obat sebagai key
              className="bg-white border border-gray-200 p-4 rounded-xl shadow-md flex flex-col items-center text-center hover:shadow-lg transition"
            >
              <img
                src={product.image_url || 'https://via.placeholder.com/150'}
                alt={product.nama_obat}
                className="w-full h-40 object-contain mb-4"
              />
              <p className="text-md font-semibold text-green-600 hover:underline">
                <Link to={`/product/${product.NIE}`}>{product.nama_obat}</Link>
              </p>
              <p className="text-lg text-green-700">
                Rp {product.harga ? product.harga.toLocaleString() : 'Harga Tidak Tersedia'}
              </p>
              <button
                onClick={() => addToCart(product)}
                className="mt-4 px-5 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
              >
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
