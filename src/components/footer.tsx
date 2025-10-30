import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Starbuild</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Building the future with precision, trust, and innovation. 
            Your vision, our craftsmanship — together we build excellence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-yellow-400 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-yellow-400 transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-yellow-400 transition">Services</Link></li>
            <li><Link to="/projects" className="hover:text-yellow-400 transition">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <FaPhoneAlt className="text-yellow-400" />
              <span>+255682570514</span>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-yellow-400" />
              <span>info@starbuild.com</span>
            </li>
            <li>
              <span>Downtown, </span>
                <span>Dar es Salaam, Tanzania</span>
            </li>
            {/* <li>
              <span>design by nhk</span>
            </li> */}
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-yellow-400 text-gray-900 p-2 rounded-full hover:bg-yellow-500 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/starbuild_services?igsh=ZGUzMzM3NWJiOQ=="
              className="bg-yellow-400 text-gray-900 p-2 rounded-full hover:bg-yellow-500 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="bg-yellow-400 text-gray-900 p-2 rounded-full hover:bg-yellow-500 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} <span className="text-yellow-400 font-semibold">Starbuild Construction</span>.Design by NHk All rights reserved.
      </div>
    </footer>
  );
}
