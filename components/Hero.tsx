"use client";

import Image from "next/image";
import Link from "next/link";

const photos = [
  "/images/hero/hero1.jpg",
  "/images/hero/hero2.jpg",
  "/images/hero/hero3.jpg",
  "/images/hero/hero4.jpg",
  "/images/hero/hero5.jpg",
  "/images/hero/hero6.jpg",
  "/images/hero/hero7.jpg",
  "/images/hero/hero8.jpg",
  "/images/hero/hero9.jpg",
  "/images/hero/hero10.jpg",
  "/images/hero/hero11.jpg",
  "/images/hero/hero12.jpg",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">

      {/* Background Gallery */}

      <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 gap-2 p-2">

        {photos.map((photo, index) => (

          <div
            key={index}
            className="relative overflow-hidden rounded-3xl"
          >

            <Image
              src={photo}
              alt={`Hero ${index}`}
              fill
              priority
              className="
                object-cover
                transition-transform
                duration-[12000ms]
                hover:scale-110
                animate-pulse
              "
            />

          </div>

        ))}

      </div>

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/55"></div>

      {/* Glass Card */}

      <div className="relative z-20 flex min-h-screen items-center justify-center px-5">

        <div
          className="
            w-full
            max-w-4xl
            rounded-[40px]
            border
            border-white/20
            bg-white/10
            backdrop-blur-xl
            shadow-2xl
            p-8
            md:p-14
            text-center
          "
        >

          <div className="flex justify-center">

            <Image
              src="/images/logo.png"
              alt="Mana Studio"
              width={180}
              height={180}
              className="object-contain"
            />

          </div>

          <p className="mt-8 text-sm uppercase tracking-[8px] text-yellow-400">

            Graduation Photography

          </p>

          <h1 className="mt-6 text-5xl md:text-7xl font-bold text-white">

            MANA STUDIO

          </h1>

          <p className="mt-3 text-xl tracking-[6px] text-gray-300">

            abadi dalam kolase

          </p>

          <p className="mt-8 text-lg leading-9 text-gray-200">

            Mengabadikan setiap momen wisuda bersama keluarga,
            sahabat, maupun pasangan dengan hasil foto profesional,
            elegan, dan penuh cerita.

          </p>

          <div className="mt-12 flex flex-col md:flex-row justify-center gap-5">

            <Link
              href="https://wa.me/6285814309475"
              target="_blank"
              className="
                rounded-2xl
                bg-yellow-400
                px-10
                py-4
                text-lg
                font-bold
                text-black
                transition
                hover:scale-105
              "
            >
              Booking Sekarang
            </Link>

            <a
              href="#gallery"
              className="
                rounded-2xl
                border
                border-white
                px-10
                py-4
                text-lg
                text-white
                transition
                hover:bg-white
                hover:text-black
              "
            >
              Lihat Galeri
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}