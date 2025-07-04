import React, { useState, useEffect } from 'react';
import { FaCapsules, FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import { supabase } from '../supabaseClient';
import FormObat from '../components/FormObat';

const KelolaObat = () => {
    const [obatList, setObatList] = useState([]);
    const [form, setForm] = useState({
        id_obat: null,
        nama_obat: '',
        deskripsi: '',
        komposisi: '',
        dosis: '',
        stock: '',
        NIE: '',
        tanggal_expired: '',
        image_url: ''
    });
    const [editing, setEditing] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchObat();
    }, []);

    const fetchObat = async () => {
        setLoading(true);
        setError(null);
        const { data, error } = await supabase
            .from('obat')
            .select('*')
            .order('nama_obat', { ascending: true });

        if (!error) {
            setObatList(data);
        } else {
            console.error("Error fetching obat:", error.message);
            setError("Gagal memuat data obat. Silakan coba lagi.");
        }
        setLoading(false);
    };

    const resetForm = () => {
        setForm({
            id_obat: null,
            nama_obat: '',
            deskripsi: '',
            komposisi: '',
            dosis: '',
            stock: '',
            NIE: '',
            tanggal_expired: '',
            image_url: ''
        });
        setEditing(false);
        setShowForm(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editing) {
                const { id_obat, ...updateData } = form;
                const cleanedUpdate = Object.fromEntries(
                    Object.entries(updateData).filter(([_, value]) => value !== '' && value !== null)
                );
                const { error } = await supabase
                    .from('obat')
                    .update(cleanedUpdate)
                    .eq('id_obat', id_obat);
                if (error) throw error;
                alert('Obat berhasil diperbarui!');
            } else {
                const { id_obat, ...rawData } = form;
                const cleanedInsert = Object.fromEntries(
                    Object.entries(rawData).filter(([_, value]) => value !== '' && value !== null)
                );
                const { error } = await supabase
                    .from('obat')
                    .insert(cleanedInsert);
                if (error) throw error;
                alert('Obat berhasil ditambahkan!');
            }

            fetchObat();
            resetForm();

        } catch (error) {
            console.error('❌ Error saving obat:', error.message);
            alert(`Gagal menyimpan obat: ${error.message}`);
        }
    };

    const handleEdit = (item) => {
        const cleanedItem = Object.fromEntries(
            Object.entries(item).map(([k, v]) => [k, v ?? ''])
        );
        setForm(cleanedItem);
        setEditing(true);
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id_obat) => {
        if (window.confirm('Yakin ingin menghapus obat ini? Tindakan ini tidak dapat dibatalkan.')) {
            try {
                const { error } = await supabase.from('obat').delete().eq('id_obat', id_obat);
                if (error) throw error;
                fetchObat();
                alert('Obat berhasil dihapus!');
            } catch (error) {
                console.error("Error deleting obat:", error.message);
                alert(`Gagal menghapus obat: ${error.message}`);
            }
        }
    };

    const totalPages = Math.ceil(obatList.length / itemsPerPage);
    const paginatedData = obatList.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="min-h-screen p-8 bg-gradient-to-br from-lime-50 to-emerald-50 font-sans">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h2 className="text-4xl font-extrabold text-emerald-800 flex items-center gap-3">
                    <FaCapsules className="text-emerald-600 text-5xl" /> Kelola Data Obat
                </h2>
                <button
                    onClick={() => {
                        if (showForm && editing) {
                            resetForm();
                        } else if (showForm) {
                            setShowForm(false);
                            resetForm();
                        } else {
                            resetForm();
                            setShowForm(true);
                        }
                    }}
                    className="flex items-center gap-2 bg-emerald-600 text-white px-7 py-3 rounded-full shadow-lg hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 text-lg"
                >
                    {showForm ? <FaTimes /> : <FaPlus />} {showForm ? 'Tutup Form' : 'Tambah Obat Baru'}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {showForm && (
                    <div className="lg:col-span-1">
                        <FormObat
                            form={form}
                            setForm={setForm}
                            onSubmit={handleSubmit}
                            editing={editing}
                        />
                    </div>
                )}

                <div className={`bg-white rounded-3xl shadow-xl overflow-hidden ${showForm ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
                    {loading ? (
                        <div className="p-8 text-center text-xl text-emerald-600">Memuat data obat...</div>
                    ) : error ? (
                        <div className="p-8 text-center text-xl text-red-600">{error}</div>
                    ) : (
                        <>
                            <div className="overflow-x-auto">
                                <table className="min-w-full text-base text-gray-700">
                                    <thead className="bg-emerald-600 text-white">
                                        <tr>
                                            <th className="py-4 px-5 text-left rounded-tl-3xl">No</th>
                                            <th className="py-4 px-5 text-left">Gambar</th>
                                            <th className="py-4 px-5 text-left">Nama</th>
                                            <th className="py-4 px-5 text-left">Deskripsi</th>
                                            <th className="py-4 px-5 text-left">Komposisi</th>
                                            <th className="py-4 px-5 text-left">Dosis</th>
                                            <th className="py-4 px-5 text-left">Stok</th>
                                            <th className="py-4 px-5 text-left">NIE</th>
                                            <th className="py-4 px-5 text-left">Expired</th>
                                            <th className="py-4 px-5 text-center rounded-tr-3xl">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedData.map((item, index) => (
                                            <tr key={item.id_obat} className="border-b border-gray-100 even:bg-lime-50 hover:bg-lime-100 transition-colors duration-200">
                                                <td className="py-3 px-5">{(currentPage - 1) * itemsPerPage + index + 1}</td>
                                                <td className="py-3 px-5">
                                                    {item.image_url ? (
                                                        <img
                                                            src={item.image_url}
                                                            alt={item.nama_obat}
                                                            className="w-16 h-16 object-contain rounded-lg shadow"
                                                        />
                                                    ) : (
                                                        <span className="text-gray-400">-</span>
                                                    )}
                                                </td>
                                                <td className="py-3 px-5 font-medium text-emerald-700">{item.nama_obat}</td>
                                                <td className="py-3 px-5 truncate max-w-xs">{item.deskripsi || '-'}</td>
                                                <td className="py-3 px-5 truncate max-w-xs">{item.komposisi || '-'}</td>
                                                <td className="py-3 px-5 truncate max-w-xs">{item.dosis || '-'}</td>
                                                <td className="py-3 px-5">{item.stock}</td>
                                                <td className="py-3 px-5">{item.NIE || '-'}</td>
                                                <td className="py-3 px-5">{item.tanggal_expired ? new Date(item.tanggal_expired).toLocaleDateString('id-ID') : '-'}</td>
                                                <td className="py-3 px-5 text-center space-x-3">
                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        className="text-blue-600 hover:text-blue-800 transition-colors duration-200 p-2 rounded-full hover:bg-blue-100"
                                                        title="Edit Obat"
                                                    >
                                                        <FaEdit className="text-lg" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(item.id_obat)}
                                                        className="text-red-600 hover:text-red-800 transition-colors duration-200 p-2 rounded-full hover:bg-red-100"
                                                        title="Hapus Obat"
                                                    >
                                                        <FaTrash className="text-lg" />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        {paginatedData.length === 0 && (
                                            <tr>
                                                <td colSpan="10" className="text-center py-8 text-gray-500 text-lg">Tidak ada data obat yang tersedia.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {totalPages > 1 && (
                                <div className="flex justify-center items-center gap-2 py-6 bg-white border-t border-gray-100">
                                    {Array.from({ length: totalPages }, (_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentPage(index + 1)}
                                            className={`w-10 h-10 rounded-full border text-lg font-semibold transition-all duration-300
                                                ${currentPage === index + 1 ?
                                                    'bg-emerald-600 text-white shadow-md' :
                                                    'bg-white text-emerald-600 border-emerald-500 hover:bg-emerald-100'
                                                }`}
                                        >
                                            {index + 1}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default KelolaObat;
