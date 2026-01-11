"use client";

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 px-6 bg-pink-50">
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <h2 className="text-5xl font-bold text-pink-400 mb-4">Our Services</h2>
        <p className="text-gray-700 mb-16">
          Explore our premium beauty & wellness treatments.
        </p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {/* Item 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Facial Treatments</h3>
            <p className="text-gray-600">
              Deep cleansing, hydration and rejuvenation treatments for glowing skin.
            </p>
          </div>

          {/* Item 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Body Massage</h3>
            <p className="text-gray-600">
              Relaxing full body massages to relieve stress and improve circulation.
            </p>
          </div>

          {/* Item 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Nail Care</h3>
            <p className="text-gray-600">
              Professional manicure & pedicure services to keep your nails perfect.
            </p>
          </div>

          {/* Item 4 */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Hair Care</h3>
            <p className="text-gray-600">
              Nourishing treatments, keratin care, and deep repair for healthy hair.
            </p>
          </div>

          {/* Item 5 */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Hair Styling</h3>
            <p className="text-gray-600">
              Professional styling for special occasions or everyday elegance.
            </p>
          </div>

          {/* Item 6 */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all hover:scale-105">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">Color & Highlights</h3>
            <p className="text-gray-600">
              Premium coloring techniques with natural and soft highlight options.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}



