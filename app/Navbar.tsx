export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50 py-4 px-8 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-rose-600">Beauty Center</h1>

      <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
        <a href="#services" className="hover:text-rose-500">Services</a>
        <a href="#gallery" className="hover:text-rose-500">Gallery</a>
        <a href="#about" className="hover:text-rose-500">About</a>
        <a href="#contact" className="hover:text-rose-500">Contact</a>
      </div>

      <button className="px-5 py-2 bg-rose-500 text-white rounded-lg shadow hover:bg-rose-600">
        Book Now
      </button>
    </nav>
  );
}


