import React, { useState, useEffect } from 'react';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('orderHistory')) || [];
    setOrders(Array.isArray(history) ? history : []); // Ensure it's always an array
  }, []);

  return (
    <section className="p-6 md:p-12 min-h-screen bg-green-50 font-poppins">
      <h2 className="text-4xl font-bold text-green-800 mb-8 text-center">📦 Riwayat Pesanan</h2>
      {orders.length > 0 ? (
        orders.map((order, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-6 mb-6 border border-green-200">
            <p><strong>Tanggal:</strong> {new Date(order.tanggal_pesanan).toLocaleString()}</p>
            <p><strong>Metode Pembayaran:</strong> {order.pembayaran?.metode || 'Tidak tersedia'}</p>
            {order.pembayaran?.metode === 'E-Wallet' && (
              <p><strong>Detail E-Wallet:</strong> {order.pembayaran?.detail || 'Tidak ada'}</p>
            )}
            <p><strong>Status Pembayaran:</strong> {order.pembayaran?.status || 'Menunggu'}</p>
            <p><strong>Total Pembayaran:</strong> Rp {order.pembayaran?.total_bayar ? order.pembayaran.total_bayar.toLocaleString('id-ID') : '0'}</p>
            <p><strong>Alamat Pengiriman:</strong> {order.alamat_penerima}</p>
            <ul className="ml-4 list-disc mt-2">
              {order.detail_pesanan && order.detail_pesanan.length > 0 ? (
                order.detail_pesanan.map((item, i) => (
                  <li key={i}>
                    {item.obat?.nama_obat} (x{item.kuantitas || 'N/A'}) - Rp {item.obat?.harga ? (item.obat.harga * item.kuantitas).toLocaleString('id-ID') : '0'}
                  </li>
                ))
              ) : (
                <li>Detail pesanan tidak tersedia.</li>
              )}
            </ul>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-600">Belum ada riwayat pesanan.</p>
      )}
    </section>
  );
};

export default OrderHistoryPage;
