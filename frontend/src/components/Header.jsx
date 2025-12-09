import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-2xl font-bold text-gray-800">CompanyName</Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
          <Link to="/" className="hover:text-orange-500">Home</Link>
          <a href="#services" className="hover:text-orange-500">Services</a>
          <a href="#projects" className="hover:text-orange-500">Projects</a>
          <a href="#clients" className="hover:text-orange-500">Clients</a>
          <Link to="/admin" className="hover:text-orange-500">Admin</Link>
        </nav>

        <div className="hidden md:block">
          <button className="bg-orange-500 text-white px-4 py-1 rounded">Get Quote</button>
        </div>

        {/* mobile menu placeholder */}
        <div className="md:hidden text-gray-700">☰</div>
      </div>
    </header>
  );
}
