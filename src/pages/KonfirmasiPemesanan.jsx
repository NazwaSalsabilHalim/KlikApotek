import React, { useEffect, useState } from "react";
import {
  CheckCircle, XCircle, PackageSearch, MapPin,
  Phone, CreditCard, CalendarDays, Truck, CircleDollarSign
} from "lucide-react";
import { supabase } from "../supabaseClient";

const statusStyle = {
  Menunggu:     "bg-yellow-100 text-yellow-700",
  Dikonfirmasi: "bg-green-100 text-green-700",
  Ditolak:      "bg-red-100 text-red-700",
};

export default function KonfirmasiPemesanan() {
  const [data, setData] = useState([]);
  const [popup, setPopup] = useState({ show: false, msg: "", ok: true });

  /** ambil data **/
  const fetchData = async () => {
    const { data, error } = await supabase
      .from("pemesanan")
      .select("*")
      .order("tanggal_pesanan", { ascending: false });

    if (error) console.error(error.message);
    else       setData(data);
  };

  useEffect(() => { fetchData(); }, []);

  /** update status pesanan **/
  const updateStatus = async (id_pesanan, statusBaru) => {
    const { error } = await supabase
      .from("pemesanan")
      .update({ status: statusBaru })
      .eq("id_pesanan", id_pesanan);

    if (error) {
      console.error(error.message);
      setPopup({ show: true, ok: false, msg: "Gagal memperbarui status!" });
    } else {
      setPopup({
        show : true,
        ok   : statusBaru === "Dikonfirmasi",
        msg  : `Pesanan #${id_pesanan} ${statusBaru === "Dikonfirmasi" ? "berhasil dikonfirmasi" : "ditolak"}.`
      });
      fetchData();
    }
    setTimeout(() => setPopup({ show: false }), 2500);
  };

  return (
    <div className="relative flex min-h-screen">
      {/* Pop-up */}
      {popup.show && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-xl text-center max-w-sm">
            {popup.ok
              ? <CheckCircle size={40} className="mx-auto text-green-600" />
              : <XCircle size={40} className="mx-auto text-red-500" /> }
            <p className="mt-3 font-semibold text-gray-800">{popup.msg}</p>
          </div>
        </div>
      )}

      {/* Halaman */}
      <main className="flex-1 p-8 bg-gradient-to-br from-green-50 to-white overflow-y-auto">
        <h2 className="text-4xl font-extrabold text-green-700 mb-8 text-center flex items-center justify-center gap-3">
          <PackageSearch size={28} /> Konfirmasi Pesanan
        </h2>

        <div className="grid gap-8 max-w-5xl mx-auto">
          {data.map((order) => {
            const ongkir   = 5000;
            const total    = order.total_harga ?? 0;
            const subtotal = Math.max(0, total - ongkir);

            return (
              <div key={order.id_pesanan}
                   className="bg-white border rounded-2xl shadow p-6 space-y-6">

                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-lg font-semibold">ID: #{order.id_pesanan}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <CalendarDays size={14} />
                      {new Date(order.tanggal_pesanan).toLocaleString("id-ID")}
                    </p>
                  </div>
                  <span className={`text-sm px-3 py-1 rounded-full font-medium ${statusStyle[order.status] || "bg-gray-100 text-gray-700"}`}>
                    {order.status}
                  </span>
                </div>

                {/* Produk */}
                <div>
                  <h3 className="font-bold text-green-600 mb-2 flex items-center gap-2">
                    <PackageSearch size={18} /> Produk
                  </h3>
                  <ul className="text-sm text-gray-700 list-disc ml-5 space-y-1">
                    {(order.produk || []).map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </div>

                {/* Alamat */}
                <div>
                  <h3 className="font-bold text-green-600 mb-2 flex items-center gap-2">
                    <MapPin size={18} /> Pengiriman
                  </h3>
                  <div className="text-sm space-y-1 ml-1">
                    <p><strong>Nama:</strong> {order.nama_penerima}</p>
                    <p><strong><Phone size={14} className="inline" />:</strong> {order.no_telepon}</p>
                    <p><strong>Alamat:</strong> {order.alamat_penerima}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Pembayaran */}
                  <div>
                    <h3 className="font-bold text-green-600 mb-2 flex items-center gap-2">
                      <CreditCard size={18} /> Pembayaran
                    </h3>
                    <p className="text-sm text-gray-700 ml-1">{order.jenis_pembayaran || "-"}</p>
                  </div>

                  {/* Biaya */}
                  <div>
                    <h3 className="font-bold text-green-600 mb-2 flex items-center gap-2">
                      <CircleDollarSign size={18} /> Biaya
                    </h3>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>Subtotal: Rp{subtotal.toLocaleString("id-ID")}</p>
                      <p>Ongkir: Rp{ongkir.toLocaleString("id-ID")}</p>
                      <p className="font-bold text-green-700">
                        Total: Rp{total.toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 flex items-center gap-1">
                  <Truck size={14} /> Estimasi pengiriman: 1–3 hari kerja
                </p>

                {/* Tombol aksi */}
                {order.status === "Menunggu" && (
                  <div className="flex justify-end gap-3 pt-3">
                    <button
                      onClick={() => updateStatus(order.id_pesanan, "Ditolak")}
                      className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                      <XCircle size={16} /> Tolak
                    </button>
                    <button
                      onClick={() => updateStatus(order.id_pesanan, "Dikonfirmasi")}
                      className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
                      <CheckCircle size={16} /> Konfirmasi
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
