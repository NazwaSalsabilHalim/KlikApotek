import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const FormObat = ({ form, setForm, onSubmit, editing }) => {
  const [uploading, setUploading] = useState(false);

  const handleChange = (e) => {
    setForm((prevForm) => ({
      ...prevForm,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
    const filePath = `images/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('images') // pastikan bucket ini ada dan publik
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('UPLOAD ERROR:', uploadError.message);
      alert('❌ Gagal mengunggah gambar: ' + uploadError.message);
      setUploading(false);
      return;
    }

    // Mendapatkan URL publik dari gambar yang diunggah
    const { data } = supabase.storage.from('images').getPublicUrl(filePath);
    const publicUrl = data.publicUrl;

    console.log('✅ Gambar berhasil diupload:', publicUrl);

    setForm((prev) => ({
      ...prev,
      image_url: publicUrl,
    }));

    setUploading(false);
  };

  return (
    <form onSubmit={onSubmit} className="bg-white p-8 rounded-3xl shadow-xl space-y-5">
      <h3 className="text-3xl font-bold text-emerald-800 mb-6 text-center">
        {editing ? 'Edit Detail Obat' : 'Tambah Obat Baru'}
      </h3>

      {/* Input Nama Obat */}
      <div>
        <label htmlFor="nama_obat" className="block text-sm font-medium text-gray-700 mb-1">Nama Obat</label>
        <input
          type="text"
          id="nama_obat"
          name="nama_obat"
          value={form.nama_obat}
          onChange={handleChange}
          required
          placeholder="Contoh: Paracetamol"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Input Deskripsi */}
      <div>
        <label htmlFor="deskripsi" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
        <textarea
          id="deskripsi"
          name="deskripsi"
          value={form.deskripsi}
          onChange={handleChange}
          rows="3"
          placeholder="Contoh: Meredakan nyeri dan demam"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        ></textarea>
      </div>

      {/* Input Komposisi */}
      <div>
        <label htmlFor="komposisi" className="block text-sm font-medium text-gray-700 mb-1">Komposisi</label>
        <textarea
          id="komposisi"
          name="komposisi"
          value={form.komposisi}
          onChange={handleChange}
          rows="3"
          placeholder="Contoh: Paracetamol 500 mg"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        ></textarea>
      </div>

      {/* Input Dosis */}
      <div>
        <label htmlFor="dosis" className="block text-sm font-medium text-gray-700 mb-1">Dosis</label>
        <input
          type="text"
          id="dosis"
          name="dosis"
          value={form.dosis}
          onChange={handleChange}
          placeholder="Contoh: 3x sehari 1 tablet"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Input Harga */}
      <div>
        <label htmlFor="harga" className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
        <input
          type="number"
          id="harga"
          name="harga"
          value={form.harga}
          onChange={handleChange}
          placeholder="Contoh: 12000"
          required
          min="0"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Input Stok */}
      <div>
        <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">Stok</label>
        <input
          type="number"
          id="stock"
          name="stock"
          value={form.stock}
          onChange={handleChange}
          required
          min="0"
          placeholder="Contoh: 25"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Input NIE */}
      <div>
        <label htmlFor="NIE" className="block text-sm font-medium text-gray-700 mb-1">NIE</label>
        <input
          type="text"
          id="NIE"
          name="NIE"
          value={form.NIE}
          onChange={handleChange}
          placeholder="Contoh: TR-123-45-6789"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Input Tanggal Expired */}
      <div>
        <label htmlFor="tanggal_expired" className="block text-sm font-medium text-gray-700 mb-1">Tanggal Expired</label>
        <input
          type="date"
          id="tanggal_expired"
          name="tanggal_expired"
          value={form.tanggal_expired}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500"
        />
      </div>

      {/* Upload Gambar */}
      <div>
        <label htmlFor="image_upload" className="block text-sm font-medium text-gray-700 mb-1">Gambar Obat</label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="w-full"
        />
        {uploading && <p className="text-sm text-gray-500 mt-2">Mengunggah gambar...</p>}

        {/* Preview Gambar */}
        {form.image_url && (
          <img
            src={form.image_url}
            alt="Preview"
            onError={(e) => {
              console.error('❌ Gagal load gambar:', form.image_url);
              e.target.src = 'https://via.placeholder.com/150?text=Gagal+load+gambar';
            }}
            className="w-32 h-32 object-contain mt-3 rounded shadow"
          />
        )}
      </div>

      {/* Tombol Submit */}
      <button
        type="submit"
        disabled={uploading}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition duration-300 ease-in-out mt-6 text-lg
        disabled:opacity-60 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {editing ? 'Simpan Perubahan' : 'Tambah Obat'}
      </button>
    </form>
  );
};

export default FormObat;
