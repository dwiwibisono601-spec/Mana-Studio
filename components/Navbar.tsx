"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-black/95 shadow-lg backdrop-blur-xl"
          : "bg-black/70 backdrop-blur-md"
      }`}
    >
      {/* ================= NAVBAR UTAMA ================= */}
      <div className="mx-auto flex min-h-[68px] w-full max-w-7xl items-center justify-between px-3 sm:min-h-[76px] sm:px-5 md:min-h-[88px] md:px-6 lg:px-8">

        {/* ================= LOGO ================= */}
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="Mana Studio"
            width={80}
            height={80}
            priority
            className="
              h-10
              w-10
              shrink-0
              rounded-full
              border
              border-white/20
              object-cover
              sm:h-14
              sm:w-14
              md:h-16
              md:w-16
              lg:h-20
              lg:w-20
            "
          />

          <div className="min-w-0">
            <h1
              className="
                whitespace-nowrap
                text-base
                font-bold
                leading-tight
                text-white
                sm:text-lg
                md:text-2xl
              "
            >
              MANA STUDIO
            </h1>

            <p
              className="
                mt-0.5
                whitespace-nowrap
                text-[6px]
                tracking-[1.5px]
                text-gray-400
                sm:mt-1
                sm:text-[9px]
                sm:tracking-[3px]
                md:text-xs
                md:tracking-[5px]
              "
            >
              abadi dalam kolase
            </p>
          </div>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <ul className="hidden items-center gap-7 text-white md:flex lg:gap-8">
          <li>
            <a
              href="#"
              className="transition hover:text-yellow-400"
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#gallery"
              className="transition hover:text-yellow-400"
            >
              Galeri
            </a>
          </li>

          <li>
            <a
              href="#pricing"
              className="transition hover:text-yellow-400"
            >
              Paket
            </a>
          </li>

          <li>
            <a
              href="#about"
              className="transition hover:text-yellow-400"
            >
              Tentang
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className="transition hover:text-yellow-400"
            >
              Kontak
            </a>
          </li>
        </ul>

        {/* ================= BOOKING DESKTOP ================= */}
        <Link
          href="/booking"
          className="
            hidden
            rounded-xl
            border
            border-white
            px-5
            py-3
            text-sm
            font-medium
            text-white
            transition
            hover:bg-white
            hover:text-black
            md:block
            lg:px-6
          "
        >
          Booking Sekarang
        </Link>

        {/* ================= MOBILE HAMBURGER ================= */}
        <button
          type="button"
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            ml-2
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-lg
            text-2xl
            leading-none
            text-white
            transition
            hover:bg-white/10
            active:bg-white/20
            md:hidden
          "
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div
          className="
            max-h-[calc(100vh-68px)]
            overflow-y-auto
            border-t
            border-white/10
            bg-black/95
            backdrop-blur-xl
            md:hidden
          "
        >
          <div className="space-y-1 px-3 py-3 sm:px-4">

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="
                block
                rounded-lg
                px-4
                py-3
                text-base
                text-white
                transition
                hover:bg-white/10
                hover:text-yellow-400
              "
            >
              Home
            </a>

            <a
              href="#gallery"
              onClick={() => setMenuOpen(false)}
              className="
                block
                rounded-lg
                px-4
                py-3
                text-base
                text-white
                transition
                hover:bg-white/10
                hover:text-yellow-400
              "
            >
              Galeri
            </a>

            <a
              href="#pricing"
              onClick={() => setMenuOpen(false)}
              className="
                block
                rounded-lg
                px-4
                py-3
                text-base
                text-white
                transition
                hover:bg-white/10
                hover:text-yellow-400
              "
            >
              Paket
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="
                block
                rounded-lg
                px-4
                py-3
                text-base
                text-white
                transition
                hover:bg-white/10
                hover:text-yellow-400
              "
            >
              Tentang
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="
                block
                rounded-lg
                px-4
                py-3
                text-base
                text-white
                transition
                hover:bg-white/10
                hover:text-yellow-400
              "
            >
              Kontak
            </a>

            <Link
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="
                mt-3
                block
                rounded-xl
                bg-yellow-400
                px-4
                py-3.5
                text-center
                text-base
                font-bold
                text-black
                transition
                hover:bg-yellow-300
                active:bg-yellow-500
              "
            >
              Booking Sekarang
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}

