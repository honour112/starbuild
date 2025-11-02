import { NavLink } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <nav className="bg-gray-900 text-white fixed w-full top-0 left-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-yellow-400">Starbuild</div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes size={26} /> : <FaBars size={26} />}
        </button>

        {/* Links */}
        <ul
          className={`md:flex md:items-center md:gap-8 absolute md:static bg-gray-900 left-0 w-full md:w-auto transition-all duration-300 ease-in ${
            open ? "top-16" : "top-[-400px]"
          }`}
        >
          {links.map((link) => (
            <li key={link.name} className="my-4 md:my-0 text-center">
              <NavLink
                to={link.path}
                end
                className={({ isActive }) =>
                  `text-lg font-medium hover:text-yellow-400 transition-colors ${
                    isActive
                      ? "text-yellow-400 border-b-2 border-yellow-400 pb-1"
                      : ""
                  }`
                }
                onClick={() => setOpen(false)}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
