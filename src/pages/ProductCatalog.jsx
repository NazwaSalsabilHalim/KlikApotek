import React from 'react';

const ProductCatalog = () => {
  const products = [
    {
      name: 'OBH COMBI PLUS BATUL FLU MENTHOL 100 ml',
      imageUrl: '/path/to/product-image1.jpg',
    },
    {
      name: 'PARATUSIN 10 TABLET',
      imageUrl: '/path/to/product-image2.jpg',
    },
    {
      name: 'TELFAST PLUS 10 TABLET',
      imageUrl: '/path/to/product-image3.jpg',
    },
    {
      name: 'TRIDEFIN SIRUP 60 ml',
      imageUrl: '/path/to/product-image4.jpg',
    },
  ];

  return (
    <div className="flex flex-col items-center p-5">
      <header className="flex justify-between w-full p-4 bg-white border-b-2 border-gray-200">
        <div className="text-2xl font-barlow-extrabold text-hijau">HealthShop</div>
        <input
          type="text"
          className="p-2 w-3/5 rounded border border-gray-300"
          placeholder="Cari obat..."
        />
      </header>

      <div className="flex justify-around w-full mt-5">
        <div className="px-4 py-2 cursor-pointer text-teks">Kepala</div>
        <div className="px-4 py-2 cursor-pointer text-teks">Batuk & Flu</div>
        <div className="px-4 py-2 cursor-pointer text-teks">Demam</div>
        <div className="px-4 py-2 cursor-pointer text-teks">Mata</div>
        <div className="px-4 py-2 cursor-pointer text-teks">Pencernaan</div>
      </div>

      <div className="grid grid-cols-2 gap-5 mt-5">
        {products.map((product, index) => (
          <div
            key={index}
            className="border border-gray-300 p-4 text-center rounded-xl shadow-md"
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-auto mb-3"
            />
            <h3 className="text-lg text-teks">{product.name}</h3>
            <button className="mt-4 px-5 py-2 bg-hijau text-white rounded hover:bg-green-700">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCatalog;
