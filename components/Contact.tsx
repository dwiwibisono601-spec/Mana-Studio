import { FaWhatsapp, FaInstagram, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-neutral-950 py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white">
            Hubungi Kami
          </h2>

          <p className="text-gray-400 mt-4">
            Siap mengabadikan momen Foto terbaikmu.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Informasi Kontak */}
          <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8">

            <h3 className="text-3xl font-bold text-white mb-8">
              Informasi Kontak
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4 text-white">
                <FaWhatsapp className="text-3xl text-green-500" />
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-gray-400">+62 858-1430-9475</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white">
                <FaInstagram className="text-3xl text-pink-500" />
                <div>
                  <p className="font-semibold">Instagram</p>
                  <p className="text-gray-400">@Manas.Studio</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white">
                <FaEnvelope className="text-3xl text-blue-400" />
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-400">
                    info@ManaStudio.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-white">
                <FaMapMarkerAlt className="text-3xl text-red-500" />
                <div>
                  <p className="font-semibold">Alamat</p>
                  <p className="text-gray-400">
                    Ciseeng,Kab.Bogor,Jawa Barat
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Form Kontak */}
          <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl p-8">

            <h3 className="text-3xl font-bold text-white mb-8">
              Kirim Pesan
            </h3>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Nama"
                className="w-full rounded-xl bg-black/40 border border-white/10 p-4 text-white"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full rounded-xl bg-black/40 border border-white/10 p-4 text-white"
              />

              <textarea
                rows={5}
                placeholder="Pesan..."
                className="w-full rounded-xl bg-black/40 border border-white/10 p-4 text-white"
              ></textarea>

              <button
                className="w-full rounded-xl bg-yellow-400 py-4 font-bold text-black hover:bg-yellow-300 transition"
              >
                Kirim Pesan
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}