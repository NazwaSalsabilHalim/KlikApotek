import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTruck } from 'react-icons/fi';
import { BsCashCoin } from 'react-icons/bs';
import { FiSmartphone } from 'react-icons/fi';

const PaymentPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    address: '',
    phone: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('E-Wallet'); // State untuk metode pembayaran utama
  const [eWalletOption, setEWalletOption] = useState('OVO'); // State untuk memilih OVO, Dana, GoPay

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cartItems')) || [];
    setCartItems(storedCart);
  }, []);

  const calculateTotal = () => {
    const productTotal = cartItems.reduce(
      (total, item) =>
        total + (item.obat?.harga || 0) * (item.quantity || 1),
      0
    );
    const shippingCost = 10000; // Biaya pengiriman tetap
    return productTotal + shippingCost;
  };

  const handlePay = () => {
    if (!shippingInfo.name || !shippingInfo.address || !shippingInfo.phone) {
      alert('Mohon lengkapi informasi pengiriman!');
      return;
    }

    const totalBayar = calculateTotal();

    const orderData = {
      id_pesanan: Date.now(),
      nama_penerima: shippingInfo.name,
      alamat_penerima: shippingInfo.address,
      no_telepon: shippingInfo.phone,
      status: 'Menunggu',
      tanggal_pesanan: new Date().toISOString(),
      pembayaran: {
        metode: paymentMethod, // Metode pembayaran utama
        detail: paymentMethod === 'E-Wallet' ? eWalletOption : null, // Jika E-Wallet, simpan metode lebih spesifik
        total_bayar: totalBayar,
        status: 'Menunggu',
      },
      detail_pesanan: cartItems.map(item => ({
        kuantitas: item.quantity,
        harga_satuan: item.obat?.harga,
        subtotal: item.obat?.harga * item.quantity,
        id_obat: item.id_obat,
      }))
    };

    const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
    orderHistory.push(orderData);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    localStorage.removeItem('cartItems');

    alert('Pesanan berhasil dibuat');
    navigate('/OrderHistory');
  };

  return (
    <section className="px-6 md:px-20 py-16 bg-gradient-to-b from-green-100 via-white to-green-50 min-h-screen font-poppins">
      <h2 className="text-4xl font-extrabold text-center text-green-800 mb-12 drop-shadow-lg">
        🧾 Konfirmasi & Pembayaran
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Ringkasan Pesanan */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-200">
          <h3 className="text-2xl font-semibold mb-6 text-green-700 flex items-center gap-2">
            <FiTruck className="text-green-600" /> Ringkasan Pesanan
          </h3>
          <ul className="ml-4 list-disc text-sm text-gray-700 space-y-1">
            {cartItems.length > 0 ? (
              cartItems.map((item, index) => (
                <li key={index}>
                  {item.obat?.nama_obat} (x{item.quantity}) - Rp{' '}
                  {((item.obat?.harga || 0) * item.quantity).toLocaleString('id-ID')}
                </li>
              ))
            ) : (
              <li>Tidak ada produk.</li>
            )}
          </ul>
          <p className="mt-3 text-sm"><strong>Biaya Pengiriman:</strong> Rp 10.000</p>
          <p className="mt-1 text-sm">
            <strong>Total:</strong> Rp {calculateTotal().toLocaleString('id-ID')}
          </p>
        </div>

        {/* Informasi Pengiriman */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-green-200">
          <h3 className="text-2xl font-semibold mb-6 text-green-700 flex items-center gap-2">
            <FiTruck className="text-green-600" /> Informasi Pengiriman
          </h3>
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <label className="block mb-1 font-semibold">Nama Lengkap</label>
              <input
                type="text"
                value={shippingInfo.name}
                onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })}
                className="w-full p-2 rounded-md border border-green-300 focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block mb-1 font-semibold">Alamat</label>
              <textarea
                value={shippingInfo.address}
                onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                className="w-full p-2 rounded-md border border-green-300 focus:ring-2 focus:ring-green-500"
              ></textarea>
            </div>
            <div>
              <label className="block mb-1 font-semibold">No. Telepon</label>
              <input
                type="text"
                value={shippingInfo.phone}
                onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                className="w-full p-2 rounded-md border border-green-300 focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Metode Pembayaran */}
      <div className="mt-16 bg-white p-8 rounded-2xl shadow-xl border border-green-200">
        <h3 className="text-2xl font-semibold mb-6 text-green-700">Metode Pembayaran</h3>
        <div className="space-y-4 text-sm text-gray-700">
          {/* E-Wallet */}
          <label className="flex items-center gap-4 p-3 rounded-lg cursor-pointer border hover:border-green-400 transition-all duration-300">
            <input
              type="radio"
              name="payment"
              value="E-Wallet"
              checked={paymentMethod === 'E-Wallet'}
              onChange={(e) => {
                setPaymentMethod(e.target.value);
                setEWalletOption(''); // Reset eWalletOption when switching to E-Wallet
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

          {/* COD */}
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

      <div className="mt-6 flex gap-4 justify-center">
        <button
          onClick={handlePay}
          className={`px-6 py-3 rounded-md text-white bg-green-600 hover:bg-green-700`}
        >
          Bayar Sekarang
        </button>
      </div>
    </section>
  );
};

export default PaymentPage;
