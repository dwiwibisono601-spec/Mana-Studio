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
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 backdrop-blur-xl shadow-lg"
          : "bg-black/70 backdrop-blur-md"
      }`}
    >
      {/* ================= NAVBAR UTAMA ================= */}
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* ================= LOGO ================= */}
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/logo.png"
            alt="Mana Studio"
            width={80}
            height={80}
            priority
            className="
              h-14
              w-14
              shrink-0
              rounded-full
              border
              border-white/20
              object-cover
              sm:h-16
              sm:w-16
              md:h-20
              md:w-20
            "
          />

          <div className="min-w-0">
            <h1
              className="
                whitespace-nowrap
                text-lg
                font-bold
                text-white
                sm:text-xl
                md:text-2xl
              "
            >
              MANA STUDIO
            </h1>

            <p
              className="
                mt-1
                whitespace-nowrap
                text-[8px]
                tracking-[3px]
                text-gray-400
                sm:text-[9px]
                sm:tracking-[4px]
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
          aria-label="Buka menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            flex
            h-11
            w-11
            shrink-0
            items-center
            justify-center
            rounded-lg
            text-3xl
            leading-none
            text-white
            transition
            hover:bg-white/10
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
            border-t
            border-white/10
            bg-black/95
            backdrop-blur-xl
            md:hidden
          "
        >
          <div className="px-4 py-3">

            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="
                block
                rounded-lg
                px-4
                py-3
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
                text-white
                transition
                hover:bg-white/10
                hover:text-yellow-400
              "
            >
              Kontak
            </a>

            {/* Booking */}
            <Link
              href="/booking"
              onClick={() => setMenuOpen(false)}
              className="
                mt-3
                block
                rounded-xl
                bg-yellow-400
                px-4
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
        </div>
      )}
    </nav>
  );
}