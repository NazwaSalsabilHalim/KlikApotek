import React from 'react';
import { useParams } from 'react-router-dom';
import obatData from '../data/obat.json';

const ProductDetail = () => {
  const { slug } = useParams();
  const product = obatData.find((item) => item.slug === slug);

  if (!product) {
    return <div className="text-center mt-10">Produk tidak ditemukan.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg mt-10">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-60 object-contain mb-6"
      />
      <h1 className="text-2xl font-bold text-green-700 mb-2">{product.name}</h1>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <div className="text-sm text-gray-500">Kategori: {product.category}</div>
    </div>
  );
};

export default ProductDetail;
