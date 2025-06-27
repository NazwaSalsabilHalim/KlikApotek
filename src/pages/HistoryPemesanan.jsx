import React, { useState } from 'react';
import { FaBoxOpen } from 'react-icons/fa';

const OrderHistory = () => {
  const allOrders = [
    {
      id: 'ORD001',
      date: '2025-06-21',
      products: ['Paracetamol', 'Betadine'],
      image: '/img/product/Paracetamol.png',
      total: 25000,
      status: 'Selesai',
    },
    {
      id: 'ORD002',
      date: '2025-06-22',
      products: ['Mylanta'],
      image: '/img/product/Mylanta.jpeg',
      total: 18000,
      status: 'Dikirim',
    },
    {
      id: 'ORD003',
      date: '2025-06-23',
      products: ['OBH Combi'],
      image: '/img/product/obhcombi.jpeg',
      total: 22000,
      status: 'Diproses',
    },
  ];

  const statusStyle = {
    Selesai: 'bg-green-100 text-green-700',
    Dikirim: 'bg-blue-100 text-blue-700',
    Diproses: 'bg-yellow-100 text-yellow-700',
    Dibatalkan: 'bg-red-100 text-red-700',
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const ordersPerPage = 2;

  const totalPages = Math.ceil(allOrders.length / ordersPerPage);
  const paginatedOrders = allOrders.slice(
    (currentPage - 1) * ordersPerPage,
    currentPage * ordersPerPage
  );

  return (
    <section className="px-6 md:px-16 py-16 bg-gradient-to-b from-green-50 to-white min-h-screen">
      <h2 className="text-3xl font-extrabold text-green-700 mb-10 text-center">
        <FaBoxOpen className="inline-block mr-2" />
        Riwayat Pemesanan Anda
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="py-3 px-4">No.</th>
              <th className="py-3 px-6 text-left">Gambar</th>
              <th className="py-3 px-6 text-left">Produk</th>
              <th className="py-3 px-6 text-left">Tanggal</th>
              <th className="py-3 px-6 text-left">Total</th>
              <th className="py-3 px-6 text-left">Status</th>
              <th className="py-3 px-6 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {paginatedOrders.map((order, index) => (
              <tr key={order.id} className="border-b hover:bg-gray-50 transition duration-300">
                <td className="py-4 px-4 text-center font-semibold">{(currentPage - 1) * ordersPerPage + index + 1}</td>
                <td className="py-4 px-6">
                  <img
                    src={order.image}
                    alt={order.products[0]}
                    className="w-20 h-20 rounded-lg shadow object-contain"
                  />
                </td>
                <td className="py-4 px-6">
                  <div className="font-bold text-gray-800">{order.products.join(', ')}</div>
                  <div className="text-sm text-gray-500">#{order.id}</div>
                </td>
                <td className="py-4 px-6">{order.date}</td>
                <td className="py-4 px-6 font-medium text-green-800">
                  Rp{order.total.toLocaleString('id-ID')}
                </td>
                <td className="py-4 px-6">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusStyle[order.status]}`}>
                    {order.status}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-sm text-green-600 font-semibold hover:text-green-800 transition"
                  >
                    Detail
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-10 space-x-2">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 rounded-full font-semibold text-sm shadow-sm ${
              currentPage === i + 1
                ? 'bg-green-600 text-white'
                : 'bg-white border border-green-300 text-green-600'
            } hover:shadow-md transition`}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Modal Detail */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl relative">
            <h3 className="text-xl font-bold mb-4 text-green-700 text-center">
              Detail Pesanan #{selectedOrder.id}
            </h3>
            <img
              src={selectedOrder.image}
              alt={selectedOrder.products[0]}
              className="w-32 h-32 rounded-lg mb-4 object-contain mx-auto"
            />
            <div className="text-gray-700 space-y-2 text-sm">
              <p><strong>Produk:</strong> {selectedOrder.products.join(', ')}</p>
              <p><strong>Tanggal:</strong> {selectedOrder.date}</p>
              <p><strong>Total:</strong> Rp{selectedOrder.total.toLocaleString('id-ID')}</p>
              <p><strong>Status:</strong> {selectedOrder.status}</p>
            </div>
            <button
              onClick={() => setSelectedOrder(null)}
              className="mt-6 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition block mx-auto"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default OrderHistory;
