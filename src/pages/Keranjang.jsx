import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus } from 'react-icons/fa';

const Keranjang = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSessionAndCart = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();

      if (error || !session?.user) {
        console.log("No session or user is not logged in");
        setLoading(false);
        return;
      }

      setUser(session.user);

      const { data, error: fetchError } = await supabase
        .from('user_cart')
        .select('*, obat(*)')
        .eq('user_id', session.user.id);

      if (fetchError) {
        console.error("Error fetching cart items:", fetchError);
      } else {
        setCartItems(data);
      }

      setLoading(false);
    };

    fetchSessionAndCart();

    // Ambil subscription dengan benar
    const { data: authSubscription } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        fetchSessionAndCart();
      } else {
        setUser(null);
        setCartItems([]);
      }
    });

    return () => {
      authSubscription?.unsubscribe();
    };
  }, []);

  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity <= 0) return;

    const { error } = await supabase
      .from('user_cart')
      .update({ quantity: newQuantity })
      .eq('id', itemId);

    if (error) {
      console.error("Error updating quantity:", error);
    } else {
      const updated = cartItems.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      );
      setCartItems(updated);
    }
  };

  const increaseQuantity = (itemId, currentQuantity) => {
    updateQuantity(itemId, currentQuantity + 1);
  };

  const decreaseQuantity = (itemId, currentQuantity) => {
    if (currentQuantity > 1) {
      updateQuantity(itemId, currentQuantity - 1);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <h2 className="text-3xl font-bold text-green-600">Keranjang Belanja</h2>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500">Keranjang Anda kosong</div>
      ) : (
        <div className="overflow-x-auto shadow-xl rounded-xl border border-gray-200 bg-white mt-6">
          <table className="min-w-full text-sm md:text-base">
            <thead className="bg-green-600 text-white">
              <tr>
                <th className="text-left px-6 py-4">Gambar</th>
                <th className="text-left px-6 py-4">Deskripsi Produk</th>
                <th className="text-center px-4 py-4">Jumlah</th>
                <th className="text-center px-4 py-4">Total</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id} className="border-t hover:bg-green-50">
                  <td className="px-6 py-5">
                    <img
                      src={item.obat?.image_url || 'https://via.placeholder.com/150'}
                      alt={item.obat?.nama_obat}
                      className="w-24 h-24 object-contain rounded-md border"
                    />
                  </td>

                  <td className="px-6 py-5">
                    <p className="font-semibold text-gray-800">{item.obat?.nama_obat}</p>
                    <p className="text-green-700">Rp {item.obat?.harga?.toLocaleString()}</p>
                  </td>

                  <td className="text-center px-4 py-5">
                    <div className="flex justify-center items-center gap-2">
                      <button
                        onClick={() => decreaseQuantity(item.id, item.quantity)}
                        className="px-2 py-1 bg-green-600 text-white rounded-full hover:bg-green-700"
                      >
                        <FaMinus />
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                        className="w-16 text-center p-1 border rounded-md"
                        min="1"
                      />
                      <button
                        onClick={() => increaseQuantity(item.id, item.quantity)}
                        className="px-2 py-1 bg-green-600 text-white rounded-full hover:bg-green-700"
                      >
                        <FaPlus />
                      </button>
                    </div>
                  </td>

                  <td className="text-center text-gray-700 font-semibold px-4 py-5">
                    Rp {(item.obat?.harga * item.quantity).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-10 max-w-md ml-auto text-right space-y-2">
        <p className="text-gray-700">
          Biaya Pengiriman: <span className="font-medium">Rp 10,000</span>
        </p>
        <p className="text-2xl font-bold text-green-700">
          Total: Rp{" "}
          {(
            cartItems.reduce(
              (total, item) => total + (item.obat?.harga || 0) * item.quantity,
              0
            ) + 10000
          ).toLocaleString()}
        </p>
      </div>

      <div className="flex justify-between mt-6 max-w-md ml-auto">
        <button
          onClick={() => navigate("/Product")}
          className="px-5 py-2 rounded-lg border border-green-600 text-green-700 hover:bg-green-100 transition"
        >
          Kembali Belanja
        </button>

        <button
          onClick={() => {
            localStorage.setItem('cartItems', JSON.stringify(cartItems));  // Simpan ke localStorage
            navigate("/bayar");  // Redirect
          }}
          className="px-6 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition"
        >
          Selesaikan Pembayaran
        </button>
      </div>
    </div>
  );
};

export default Keranjang;
