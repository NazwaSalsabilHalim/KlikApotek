import { FaWhatsapp, FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const HubungiKami = () => {
  return (
    <section className="bg-gradient-to-b from-white to-green-50 py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-green-700 mb-12 drop-shadow-sm">
          Hubungi Kami
        </h2>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Kartu Kontak */}
          <div className="bg-white rounded-xl shadow-xl p-8 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-bold text-green-600 mb-6">Informasi Kontak</h3>

            <div className="mb-6">
              <h4 className="font-semibold text-lg mb-2">Alamat</h4>
              <p className="text-gray-700 leading-relaxed">
                Titan Center Lantai 12<br />
                Jl. Boulevard Bintaro Block B7/B1 No. 05<br />
                Bintaro Jaya Sektor 7, Tangerang Selatan 15424<br />
                Indonesia
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-2">Kontak</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-3">
                  <FaWhatsapp className="text-green-500 text-xl" /> 0817-4979-622
                </li>
                <li className="flex items-center gap-3">
                  <FaPhone className="text-blue-500 text-xl" /> 021-2221-3737
                </li>
                <li className="flex items-center gap-3">
                  <FaEnvelope className="text-red-500 text-xl" /> cs@goapotik.com
                </li>
              </ul>
            </div>
          </div>

          {/* Kartu Sosial Media */}
          <div className="bg-white rounded-xl shadow-xl p-8 hover:shadow-2xl transition duration-300">
            <h3 className="text-2xl font-bold text-green-600 mb-6">Ikuti Kami</h3>
            <p className="text-gray-700 mb-6">
              Terhubunglah dengan kami melalui media sosial untuk mendapatkan informasi, tips kesehatan, dan promo menarik lainnya!
            </p>
            <div className="flex gap-6 text-4xl">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:scale-110 transition-transform duration-200">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-pink-600 hover:scale-110 transition-transform duration-200">
                <FaInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-sky-500 hover:scale-110 transition-transform duration-200">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HubungiKami;
