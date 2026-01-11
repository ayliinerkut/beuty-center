"use client";

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 px-6 bg-pink-50">
      <div className="max-w-6xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-5xl font-bold text-pink-400 mb-16">Gallery</h2>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          
          {/* Item 1 */}
          <div className="bg-white rounded-xl shadow-md p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <img
              src="/gallery1.jpg"
              alt="Gallery 1"
              className="w-full h-64 object-cover rounded-lg"
            />
            <h3 className="mt-4 text-lg font-semibold text-gray-700">Gallery 1</h3>
          </div>

          {/* Item 2 */}
          <div className="bg-white rounded-xl shadow-md p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <img
              src="/gallery2.jpg"
              alt="Gallery 2"
              className="w-full h-64 object-cover rounded-lg"
            />
            <h3 className="mt-4 text-lg font-semibold text-gray-700">Gallery 2</h3>
          </div>

          {/* Item 3 */}
          <div className="bg-white rounded-xl shadow-md p-4 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
            <img
              src="/gallery3.jpg"
              alt="Gallery 3"
              className="w-full h-64 object-cover rounded-lg"
            />
            <h3 className="mt-4 text-lg font-semibold text-gray-700">Gallery 3</h3>
          </div>

        </div>
      </div>
    </section>
  );
}





