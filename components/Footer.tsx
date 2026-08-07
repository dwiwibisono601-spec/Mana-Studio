import Link from "next/link";
import {
  FaInstagram,
  FaWhatsapp,
  FaTiktok,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid gap-12 md:grid-cols-3">

          {/* Logo */}
          <div>

            <h2 className="text-3xl font-bold text-white">
              Mana Studio
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              Jasa fotografi wisuda profesional yang siap
              mengabadikan setiap momen berharga bersama
              keluarga, sahabat, maupun pasangan.
            </p>

          </div>

          {/* Kontak */}
          <div>

            <h3 className="text-2xl font-bold text-white">
              Kontak
            </h3>

            <div className="mt-6 space-y-4">

              <p className="flex items-center gap-3 text-gray-400">
                <FaMapMarkerAlt />
                Ciseeng,Kab.Bogor,Jawa Barat,Indonesia
              </p>

              <p className="flex items-center gap-3 text-gray-400">
                <FaPhoneAlt />
                +62 85814309475
              </p>

              <p className="flex items-center gap-3 text-gray-400">
                <FaEnvelope />
                ManaStudio@gmail.com
              </p>

            </div>

          </div>

          {/* Sosial Media */}
          <div>

            <h3 className="text-2xl font-bold text-white">
              Ikuti Kami
            </h3>

            <div className="mt-6 flex gap-5">

              <Link
                href="https://www.instagram.com/manas.tudio?igsh=aDYyOGtiMTk5dDB2"
                target="_blank"
                className="rounded-full bg-white/10 p-4 text-2xl text-white transition hover:bg-yellow-400 hover:text-black"
              >
                <FaInstagram />
              </Link>

              <Link
                href="https://wa.me/6285814309475"
                target="_blank"
                className="rounded-full bg-white/10 p-4 text-2xl text-white transition hover:bg-green-500"
              >
                <FaWhatsapp />
              </Link>

              <Link
                href="https://www.tiktok.com/@manas.tudio?_r=1&_t=ZS-98h6gg58trJ"
                target="_blank"
                className="rounded-full bg-white/10 p-4 text-2xl text-white transition hover:bg-white hover:text-black"
              >
                <FaTiktok />
              </Link>

            </div>

          </div>

        </div>

        <hr className="my-10 border-white/10" />

        <p className="text-center text-gray-500">
          © {new Date().getFullYear()} Mana Studio.
          All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}