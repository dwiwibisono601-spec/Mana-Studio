const faqs = [
  {
    question: "Bagaimana cara booking?",
    answer:
      "Klik tombol Booking Sekarang dan Anda akan diarahkan ke WhatsApp kami.",
  },
  {
    question: "Apakah Harganya Terjangkau?",
    answer:
      "Ya, Kami Ada 5 Paket Pilihan Sesuai Yang Anda Butuhkan.",
  },
  {
    question: "Apakah bisa foto di tempat yang kita pilih?",
    answer:
      "Ya, kami melayani sesi foto di kampus, studio, maupun lokasi pilihan Anda.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-4xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-white text-center">
          FAQ
        </h2>

        <div className="mt-14 space-y-6">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-semibold text-white">
                {faq.question}
              </h3>

              <p className="mt-3 text-gray-400">
                {faq.answer}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}