import Image from "next/image";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <FadeIn>
      <section id="about" className="bg-black py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-16 md:grid-cols-2">

            {/* Foto */}
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src="/images/about2.jpg"
                alt="Tentang Kami"
                width={700}
                height={800}
                className="h-auto w-full rounded-3xl object-cover transition duration-700 hover:scale-105"
                priority
              />
            </div>

            {/* Deskripsi */}
            <div>

              <p className="uppercase tracking-[6px] text-yellow-400">
                Tentang Kami
              </p>

              <h2 className="mt-4 text-5xl font-bold leading-tight text-white">
                Abadikan Setiap
                <br />
                Momen Berharga
              </h2>

              <p className="mt-8 leading-8 text-gray-400">
                MANA STUDIO adalah studio kreatif yang berdedikasi
                untuk menangkap setiap momen berharga dan
                mengubahnya menjadi karya seni yang tak terlupakan.
                Dengan keahlian dalam fotografi dan videografi,
                kami menghadirkan hasil yang tidak hanya indah secara visual,
                tetapi juga penuh dengan cerita dan emosi.
              </p>

              <p className="mt-6 leading-8 text-gray-400">
                Kenapa harus MANA STUDIO? Karena kami berkomitmen
                mengemas setiap momen dengan persiapan matang,
                koordinasi presisi, dan hasil berkualitas dengan
                harga yang tetap terjangkau.
              </p>

            </div>

          </div>

        </div>
      </section>
    </FadeIn>
  );
}