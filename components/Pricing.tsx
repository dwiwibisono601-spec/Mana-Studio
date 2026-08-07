import Link from "next/link";
import FadeIn from "./FadeIn";

const packages = [
  {
    title: "Paket Hemat",
    price: "Rp2.500.000",
    type: "Foto + Video",
    features: [
      "Short movie durasi 5–10 menit",
      "Fotografer Profesional (100+ hasil foto edited)",
      "Drive Penyimpanan Online (Google Drive khusus angkatan)",
      "Crew (1 Videografer + 1 Fotografer)",
      "Free Stiker Angkatan",
      "Video konten/Trend untuk TikTok/sosmed lainnya (3 video)",
    ],
    optional: [
      "Lighting: Mulai dari Rp500.000",
      "Cetak Banner: Mulai dari Rp25.000/meter",
      "Kaos Angkatan: Rp75.000–Rp150.000/pcs",
      "Request lain-lainnya",
    ],
  },

  {
    title: "Paket Basic",
    price: "Rp4.000.000",
    type: "Video + Foto + Drone",
    features: [
      "Short movie durasi 5–10 menit",
      "Fotografer Profesional (100+ hasil foto edited)",
      "Drive Penyimpanan Online (Google Drive khusus angkatan)",
      "Crew (1 Videografer + 1 Fotografer + Drone)",
      "Free Stiker Angkatan",
      "Video konten/Trend untuk TikTok/sosmed lainnya (4 video)",
    ],
    optional: [
      "Cetak Banner: Mulai dari Rp25.000/meter",
      "Kaos Angkatan: Rp75.000–Rp150.000/pcs",
      "Request lain-lainnya",
    ],
  },

  {
    title: "Paket Regular",
    price: "Rp5.000.000",
    type: "Video + Foto + Drone",
    features: [
      "Short movie durasi 5–10 menit",
      "Fotografer Profesional (100+ hasil foto edited)",
      "Drive Penyimpanan Online (Google Drive khusus angkatan)",
      "Crew (1 Videografer + 1 Fotografer + Drone)",
      "Lighting basic untuk sesi foto/video",
      "Free Stiker Angkatan",
      "Video konten/Trend untuk TikTok/sosmed lainnya (4 video)",
    ],
    optional: [
      "Cetak Banner: Mulai dari Rp25.000/meter",
      "Kaos Angkatan: Rp75.000–Rp150.000/pcs",
      "Request lain-lainnya (menyesuaikan)",
    ],
  },

  {
    title: "Paket Silver",
    price: "Rp7.500.000",
    type: "Video + Foto + Drone",
    features: [
      "Short movie durasi 5–10 menit",
      "Fotografer Profesional (200+ hasil foto edited)",
      "Video highlight dokumentasi acara",
      "Drone Aerial Footage (lokasi outdoor/lapangan)",
      "Drive Penyimpanan Online (Google Drive khusus angkatan)",
      "Crew Lengkap (Videografer, Fotografer, Drone Operator, dan Asisten)",
      "Lighting standar untuk sesi foto & video",
      "Tiang backdrop (belum termasuk banner)",
      "Free Stiker Angkatan",
      "Video konten/Trend untuk TikTok/sosmed lainnya (5 video)",
    ],
    optional: [
      "Cetak Banner: Mulai dari Rp25.000/meter",
      "Kaos Angkatan: Rp75.000–Rp150.000/pcs",
      "Request lain-lainnya (menyesuaikan)",
    ],
  },

  {
    title: "Paket Gold Premium",
    price: "Rp12.500.000",
    type: "Video + Foto + Drone",
    features: [
      "Short movie durasi 5–10 menit",
      "Fotografer Profesional (300+ hasil foto edited)",
      "Drone Aerial Footage (lokasi outdoor/lapangan)",
      "Drive Penyimpanan Online (Google Drive/Linktree khusus angkatan)",
      "Crew Lengkap (Videografer, Fotografer, Drone Operator, dan Asisten)",
      "Lighting untuk sesi foto dan video",
      "Photobooth + panggung + banner (sudah include banner)",
      "Tiang backdrop (belum termasuk banner)",
      "Free Stiker Angkatan",
      "Video konten/Trend untuk TikTok/sosmed lainnya menyesuaikan",
    ],
    optional: [
      "Kaos Angkatan: Mulai dari Rp75.000–Rp150.000/pcs",
      "Cetak Banner: Mulai dari Rp25.000/meter",
      "Request lain-lainnya (menyesuaikan)",
    ],
  },
];

export default function Pricing() {
  return (
    <FadeIn>
      <section id="pricing" className="bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">

          {/* Judul */}
          <div className="text-center">
            <p className="uppercase tracking-[6px] text-yellow-400">
              Paket Kami
            </p>

            <h2 className="mt-3 text-5xl font-bold text-white">
              Paket Mana Studio
            </h2>

            <p className="mt-5 text-gray-400">
              Pilih paket yang sesuai dengan kebutuhan Dokumentasimu.
            </p>
          </div>

          {/* Paket */}
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {packages.map((item, index) => (
              <div
                key={index}
                className="
                  flex flex-col
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                  p-8
                  text-white
                  backdrop-blur-xl
                  shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-3
                  hover:border-yellow-400
                  hover:shadow-yellow-400/20
                "
              >

                {/* Nama Paket */}
                <h3 className="text-3xl font-bold">
                  {item.title}
                </h3>

                {/* Jenis Paket */}
                <p className="mt-2 text-sm text-gray-400">
                  ({item.type})
                </p>

                {/* Harga */}
                <p className="mt-6 text-3xl font-bold text-yellow-400">
                  {item.price}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Harga masih bisa disesuaikan
                </p>

                {/* Include */}
                <div className="mt-8">
                  <h4 className="mb-4 text-lg font-bold text-white">
                    Include:
                  </h4>

                  <ul className="space-y-3">
                    {item.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-300"
                      >
                        <span className="mt-1 text-yellow-400">
                          ✔
                        </span>

                        <span>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tambahan Opsional */}
                <div className="mt-8 border-t border-white/10 pt-6">
                  <h4 className="mb-4 text-lg font-bold text-white">
                    Tambahan Opsional:
                  </h4>

                  <ul className="space-y-3">
                    {item.optional.map((option, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm leading-6 text-gray-400"
                      >
                        <span className="mt-1 text-yellow-400">
                          +
                        </span>

                        <span>
                          {option}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Booking */}
                <Link
                  href={`/booking?paket=${encodeURIComponent(item.title)}`}
                  className="
                    mt-10
                    block
                    rounded-xl
                    bg-yellow-400
                    py-3
                    text-center
                    font-bold
                    text-black
                    transition
                    hover:bg-yellow-300
                  "
                >
                  Booking Sekarang
                </Link>

              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}