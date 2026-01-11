export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-r from-rose-50 to-pink-50 py-32">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">

        {/* SOL TARAF – YAZILAR */}
        <div className="flex-1">
          <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
            Enhance Your Natural <br /> Beauty
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            Premium skincare & wellness treatments designed just for you.
          </p>

          <a
            href="#contact"
            className="inline-block bg-rose-500 hover:bg-rose-600 text-white font-medium px-8 py-4 rounded-xl shadow-lg transition"
          >
            Book Appointment
          </a>
        </div>

        {/* SAĞ TARAF – LOGO GÖRSELİ */}
        <div className="flex-1 flex justify-center">
          <img
            src="/hero.png"
            alt="Beauty Illustration"
            className="w-80 h-auto drop-shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}




