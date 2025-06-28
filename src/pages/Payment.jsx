import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSmartphone, FiTruck } from 'react-icons/fi';
import { BsCashCoin } from 'react-icons/bs';

const PaymentPage = () => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [eWalletOption, setEWalletOption] = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    address: '',
    phone: ''
  });

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(storedCart);
  }, []);

  const calculateTotal = () => {
    const productTotal = cartItems.reduce(
      (total, item) =>
        total + (item.obat?.harga || item.harga || 0) * (item.quantity || 1),
      0
    );
    const shippingCost = 10000;
    return productTotal + shippingCost;
  };

  const handlePay = () => {
    if (!shippingInfo.name || !shippingInfo.address || !shippingInfo.phone) {
      alert('Mohon lengkapi informasi pengiriman!');
      return;
    }

    const method =
      paymentMethod === 'E-Wallet'
        ? `${paymentMethod} (${eWalletOption})`
        : paymentMethod;
    alert(`Pembayaran dengan ${method} sedang diproses.`);
    localStorage.removeItem('cartItems');
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/keranjang');
  };

  return (
    <section className="px-6 md:px-20 py-16 bg-gradient-to-b from-green-100 via-white to-green-50 min-h-screen font-poppins">
      <h2 className="text-4xl font-extrabold text-center text-green-800 mb-12 drop-shadow-lg">
        🧾 Konfirmasi & Pembayaran
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Ringkasan Pesanan */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-200 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-2xl font-semibold mb-6 text-green-700 flex items-center gap-2">
            <FiTruck className="text-green-600" /> Ringkasan Pesanan
          </h3>
          <div className="space-y-3 text-gray-700 text-sm">
            <ul className="ml-4 list-disc">
              {cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <li key={index}>
                    {item.obat?.nama_obat || item.nama_obat} (x{item.quantity}) - Rp{' '}
                    {((item.obat?.harga || item.harga) * item.quantity).toLocaleString('id-ID')}
                  </li>
                ))
              ) : (
                <li>Tidak ada produk.</li>
              )}
            </ul>
            <p>
              <strong className="text-green-700">Biaya Pengiriman:</strong> Rp 10.000
            </p>
            <p>
              <strong className="text-green-700">Total:</strong>{' '}
              <span className="text-lg text-green-800 font-bold">
                Rp {calculateTotal().toLocaleString('id-ID')}
              </span>
            </p>
          </div>
        </div>

        {/* Form Pengiriman */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-200 hover:shadow-2xl transition-all duration-300">
          <h3 className="text-2xl font-semibold mb-6 text-green-700 flex items-center gap-2">
            <FiTruck className="text-green-600" /> Informasi Pengiriman
          </h3>
          <div className="space-y-4 text-gray-700 text-sm">
            <div>
              <label className="block mb-1 font-semibold text-green-700">Nama Lengkap</label>
              <input
                type="text"
                value={shippingInfo.name}
                onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })}
                className="w-full p-2 rounded-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Masukkan nama lengkap"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold text-green-700">Alamat Lengkap</label>
              <textarea
                value={shippingInfo.address}
                onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                className="w-full p-2 rounded-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Masukkan alamat lengkap"
              ></textarea>
            </div>
            <div>
              <label className="block mb-1 font-semibold text-green-700">No. Telepon</label>
              <input
                type="text"
                value={shippingInfo.phone}
                onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                className="w-full p-2 rounded-md border border-green-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Masukkan nomor telepon"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Metode Pembayaran */}
      <div className="mt-16 bg-white p-8 rounded-2xl shadow-xl border border-green-200">
        <h3 className="text-2xl font-semibold mb-6 text-green-700">Metode Pembayaran</h3>
        <div className="space-y-4 text-sm text-gray-700">
          <label className="flex items-center gap-4 p-3 rounded-lg cursor-pointer border hover:border-green-400 transition-all duration-300">
            <input
              type="radio"
              name="payment"
              value="E-Wallet"
              checked={paymentMethod === 'E-Wallet'}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
                setEWalletOption('');
              }}
            />
            <FiSmartphone className="text-blue-500 text-xl" />
            <span>E-Wallet (OVO, Dana, GoPay)</span>
          </label>

          {paymentMethod === 'E-Wallet' && (
            <div className="ml-6 mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {['OVO', 'Dana', 'GoPay'].map((wallet) => (
                <label
                  key={wallet}
                  className="flex items-center gap-2 p-2 rounded-lg bg-green-50 hover:bg-green-100 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="eWalletOption"
                    value={wallet}
                    checked={eWalletOption === wallet}
                    onChange={(e) => setEWalletOption(e.target.value)}
                  />
                  <span>{wallet}</span>
                </label>
              ))}
            </div>
          )}

          <label className="flex items-center gap-4 p-3 rounded-lg cursor-pointer border hover:border-green-400 transition-all duration-300">
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentMethod === 'COD'}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            <BsCashCoin className="text-yellow-600 text-xl" />
            <span>Bayar di Tempat (COD)</span>
          </label>
        </div>
      </div>

      {/* Tombol Aksi */}
      <div className="mt-12 flex justify-center gap-6 flex-wrap">
        <button
          onClick={handleCancel}
          className="px-8 py-4 rounded-xl font-semibold text-green-700 border border-green-500 hover:bg-green-100 transition-all duration-300"
        >
          Batalkan Pembayaran
        </button>

        <button
          onClick={handlePay}
          disabled={!paymentMethod || (paymentMethod === 'E-Wallet' && !eWalletOption)}
          className={`px-8 py-4 rounded-xl font-semibold text-white text-lg transition-all duration-300 shadow-lg ${
            paymentMethod && (paymentMethod !== 'E-Wallet' || eWalletOption)
              ? 'bg-green-600 hover:bg-green-700'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          Bayar Sekarang
        </button>
      </div>
    </section>
  );
};

export default PaymentPage;
