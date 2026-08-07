"use client";

import { useEffect, useState } from "react";

const packages = [
  {
    name: "Paket Hemat",
    price: "Rp2.500.000",
  },
  {
    name: "Paket Basic",
    price: "Rp4.000.000",
  },
  {
    name: "Paket Regular",
    price: "Rp5.000.000",
  },
  {
    name: "Paket Silver",
    price: "Rp7.500.000",
  },
  {
    name: "Paket Gold Premium",
    price: "Rp12.500.000",
  },
];

const eventTypes = [
  "Wisuda",
  "Pernikahan",
  "Event / Acara",
  "Acara Keluarga",
  "Organisasi",
  "Lainnya",
];

export default function Booking() {
  const [nama, setNama] = useState("");
  const [wa, setWa] = useState("");
  const [jenisAcara, setJenisAcara] = useState("Wisuda");
  const [namaAcara, setNamaAcara] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [paket, setPaket] = useState("Paket Hemat");
  const [catatan, setCatatan] = useState("");

  // Mengambil paket dari URL jika user menekan tombol
  // "Booking Sekarang" pada kartu paket
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paketUrl = params.get("paket");

    if (paketUrl) {
      const decodedPaket = decodeURIComponent(paketUrl);

      const packageExists = packages.some(
        (item) => item.name === decodedPaket
      );

      if (packageExists) {
        setPaket(decodedPaket);
      }
    }
  }, []);

  const handleBooking = () => {
    if (!nama || !wa || !tanggal) {
      alert("Mohon lengkapi Nama, Nomor WhatsApp, dan Tanggal Acara.");
      return;
    }

    const selectedPackage = packages.find(
      (item) => item.name === paket
    );

    const message = `Halo MANA STUDIO,

Saya ingin melakukan booking.

Nama : ${nama}

No. WhatsApp : ${wa}

Jenis Acara : ${jenisAcara}

Nama Acara / Instansi : ${namaAcara || "-"}

Tanggal Acara : ${tanggal}

Paket : ${paket}

Harga Paket : ${selectedPackage?.price || "-"}

Catatan :
${catatan || "-"}

Mohon informasi lebih lanjut mengenai ketersediaan jadwal dan proses booking.

Terima kasih.`;

    window.open(
      `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-black px-6 py-24 text-white">
      <div className="mx-auto max-w-2xl">

        {/* Header */}
        <div className="text-center">
          <p className="uppercase tracking-[6px] text-yellow-400">
            MANA STUDIO
          </p>

          <h1 className="mt-4 text-5xl font-bold">
            Booking
          </h1>

          <p className="mt-4 text-gray-400">
            Isi data berikut untuk melakukan booking layanan
            MANA STUDIO.
          </p>
        </div>

        {/* Form */}
        <div
          className="
            mt-12
            rounded-3xl
            border border-white/10
            bg-white/5
            p-8
            shadow-2xl
            backdrop-blur-xl
            md:p-10
          "
        >

          <div className="space-y-6">

            {/* Nama */}
            <div>
              <label className="mb-2 block font-semibold">
                Nama Lengkap
              </label>

              <input
                type="text"
                placeholder="Masukkan nama lengkap"
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={nama}
                onChange={(e) => setNama(e.target.value)}
              />
            </div>

            {/* WhatsApp */}
            <div>
              <label className="mb-2 block font-semibold">
                Nomor WhatsApp
              </label>

              <input
                type="tel"
                placeholder="Contoh: 081234567890"
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={wa}
                onChange={(e) => setWa(e.target.value)}
              />
            </div>

            {/* Jenis Acara */}
            <div>
              <label className="mb-2 block font-semibold">
                Jenis Acara
              </label>

              <select
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={jenisAcara}
                onChange={(e) => setJenisAcara(e.target.value)}
              >
                {eventTypes.map((event) => (
                  <option key={event} value={event}>
                    {event}
                  </option>
                ))}
              </select>
            </div>

            {/* Nama Acara / Instansi */}
            <div>
              <label className="mb-2 block font-semibold">
                Nama Acara / Instansi
              </label>

              <input
                type="text"
                placeholder="Contoh: Universitas Indonesia / Pernikahan Dwi & Sinta"
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={namaAcara}
                onChange={(e) => setNamaAcara(e.target.value)}
              />

              <p className="mt-2 text-sm text-gray-500">
                Bisa diisi nama universitas, sekolah, perusahaan,
                keluarga, atau nama acara.
              </p>
            </div>

            {/* Tanggal */}
            <div>
              <label className="mb-2 block font-semibold">
                Tanggal Acara
              </label>

              <input
                type="date"
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
              />
            </div>

            {/* Paket */}
            <div>
              <label className="mb-2 block font-semibold">
                Pilih Paket
              </label>

              <select
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={paket}
                onChange={(e) => setPaket(e.target.value)}
              >
                {packages.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} — {item.price}
                  </option>
                ))}
              </select>
            </div>

            {/* Catatan */}
            <div>
              <label className="mb-2 block font-semibold">
                Catatan
              </label>

              <textarea
                rows={5}
                placeholder="Tuliskan kebutuhan atau permintaan khusus..."
                className="
                  w-full
                  rounded-xl
                  border border-white/10
                  bg-black
                  px-4
                  py-4
                  text-white
                  outline-none
                  transition
                  focus:border-yellow-400
                "
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
              />
            </div>

            {/* Tombol */}
            <button
              type="button"
              onClick={handleBooking}
              className="
                w-full
                rounded-xl
                bg-yellow-400
                py-4
                font-bold
                text-black
                transition
                hover:bg-yellow-300
                hover:scale-[1.01]
              "
            >
              Booking via WhatsApp
            </button>

          </div>
        </div>
      </div>
    </main>
  );
}