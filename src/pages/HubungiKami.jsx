import { FaWhatsapp, FaPhone, FaEnvelope, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
const HubungiKami = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-16 text-gray-800">
      <h2 className="text-3xl font-extrabold mb-8 text-center text-green-700">Hubungi Kami</h2>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* Informasi Kontak */}
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-green-600 mb-2">Alamat</h3>
            <p>
              Titan Center Lantai 12 <br />
              Jl. Boulevard Bintaro Block B7/B1 No. 05 <br />
              Bintaro Jaya Sektor 7, Tangerang Selatan 15424 <br />
              Indonesia
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-green-600 mb-2">Kontak</h3>
            <p className="flex items-center gap-2">
              <FaWhatsapp className="text-green-500" /> 0817-4979-622
            </p>
            <p className="flex items-center gap-2">
              <FaPhone className="text-blue-500" /> 021-2221-3737
            </p>
            <p className="flex items-center gap-2">
              <FaEnvelope className="text-red-500" /> cs@goapotik.com
            </p>
          </div>
        </div>

        {/* Sosial Media */}
        <div>
          <h3 className="text-xl font-semibold text-green-600 mb-4">Ikuti Kami di Sosial Media</h3>
          <div className="flex gap-6 text-3xl">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-blue-600 hover:text-blue-800 transition">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-pink-600 hover:text-pink-800 transition">
              <FaInstagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-600 transition">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HubungiKami;
