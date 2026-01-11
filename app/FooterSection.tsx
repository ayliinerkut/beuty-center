"use client";

export default function Footer() {
  return (
    <footer className="bg-black py-12 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Logo / Name */}
        <h3 className="text-2xl font-bold text-pink-400 mb-6">Beauty Center</h3>

        {/* Navigation Links */}
        <ul className="flex justify-center gap-6 mb-6 text-gray-300">
          <li><a href="#about" className="hover:text-pink-400 transition-colors">About</a></li>
          <li><a href="#contact" className="hover:text-pink-400 transition-colors">Contact</a></li>
          <li><a href="#services" className="hover:text-pink-400 transition-colors">Services</a></li>
          <li><a href="#filter" className="hover:text-pink-400 transition-colors">Filter</a></li>
        </ul>

        {/* Social Links */}
        <div className="flex justify-center gap-4 mb-6">
          <a href="#" className="text-pink-400 hover:text-pink-500 transition-colors">Facebook</a>
          <a href="#" className="text-pink-400 hover:text-pink-500 transition-colors">Instagram</a>
          <a href="#" className="text-pink-400 hover:text-pink-500 transition-colors">Twitter</a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Beauty Center. All rights reserved.
        </p>
      </div>
    </footer>
  );
}


