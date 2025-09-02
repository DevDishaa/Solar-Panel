import React, { useState } from "react";
import { Menu, X, Phone, Mail, MapPin, Facebook } from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-md">
      {/* Top Bar */}
      <div className="bg-black text-white text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-2 space-y-2 md:space-y-0">
          <div className="flex flex-wrap items-center space-x-6 text-orange-500">
            <div className="flex items-center space-x-1">
              <Phone size={16} /> <span>01223 863585</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail size={16} /> <span>info@cambridge-solar.co.uk</span>
            </div>
            <div className="flex items-center space-x-1">
              <MapPin size={16} />
              <span>
                Unit 6 Beech Court, Willow Road, Fenstanton, Cambridge, PE28 9RF
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Facebook size={18} className="text-white cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-black text-white relative">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2">
            {/* <img
              src="https://cambridge-solar.co.uk/wp-content/uploads/2025/05/Header-copy.webp"
              alt="Cambridge Solar"
              className="h-10 w-auto"
            /> */}
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 text-sm font-medium">
            <li className="hover:text-orange-500 cursor-pointer">Why Us?</li>
            <li className="hover:text-orange-500 cursor-pointer">Solar</li>
            <li className="hover:text-orange-500 cursor-pointer">Battery Storage</li>
            <li className="hover:text-orange-500 cursor-pointer">EV Chargers</li>
            <li className="hover:text-orange-500 cursor-pointer">Electrical</li>
            <li className="hover:text-orange-500 cursor-pointer">Service Areas</li>
            <li className="hover:text-orange-500 cursor-pointer">Contact Us</li>
          </ul>

          {/* CTA Button */}
          <button className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-full">
            GET A FREE QUOTE
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-black px-4 pb-4">
            <ul className="flex flex-col space-y-3 text-sm font-medium">
              <li className="hover:text-orange-500 cursor-pointer">Why Us?</li>
              <li className="hover:text-orange-500 cursor-pointer">Solar</li>
              <li className="hover:text-orange-500 cursor-pointer">Battery Storage</li>
              <li className="hover:text-orange-500 cursor-pointer">EV Chargers</li>
              <li className="hover:text-orange-500 cursor-pointer">Electrical</li>
              <li className="hover:text-orange-500 cursor-pointer">Service Areas</li>
              <li className="hover:text-orange-500 cursor-pointer">Contact Us</li>
            </ul>
            <button className="mt-4 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-full">
              GET A FREE QUOTE
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
