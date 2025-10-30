import { motion } from "framer-motion";
import { FaHardHat, FaBuilding, FaTools, FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Heroimaage from "../assets/IMG-20251027-WA0070.jpg";

export default function Home() {
  return (
    <div className="text-gray-800 bg-gray-50 pb-20"> {/* Added bottom padding */}
      
      {/* HERO SECTION */}
      <section
        className="relative flex flex-col items-center justify-center text-center h-screen bg-cover bg-center"
        style={{
          backgroundImage: `url(${Heroimaage})`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-4"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-4">
            Building the Future with Precision
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto">
            At <span className="font-semibold text-yellow-400">Starbuild</span>, 
            we create world-class infrastructure with innovation and trust.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/services"
              className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
            >
              Explore Services
            </Link>
            <Link
              to="/contact"
              className="border border-yellow-400 text-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 hover:text-gray-900 transition"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-20 px-6 md:px-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6 text-gray-900"
        >
          Who We Are
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto text-lg text-gray-600"
        >
          Starbuild is a leading construction agency dedicated to delivering
          exceptional building and renovation services across Africa. We
          prioritize safety, innovation, and lasting impact in every project we
          undertake.
        </motion.p>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-900">
          Our Core Services
        </h2>

        <div className="grid gap-10 md:grid-cols-3 max-w-6xl mx-auto px-6">
          {[
            {
              icon: <FaBuilding size={40} className="text-yellow-500 mx-auto" />,
              title: "Architecture & Design",
              text: "Modern, sustainable, and elegant designs for all kinds of projects.",
            },
            {
              icon: <FaTools size={40} className="text-yellow-500 mx-auto" />,
              title: "Construction & Renovation",
              text: "High-quality construction, from concept to completion.",
            },
            {
              icon: <FaHardHat size={40} className="text-yellow-500 mx-auto" />,
              title: "Project Management",
              text: "On-time delivery, budget control, and strong client communication.",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              {service.icon}
              <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">
                {service.title}
              </h3>
              <p className="text-gray-600">{service.text}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            to="/services"
            className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
          >
            View All Services
          </Link>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20 bg-gray-900 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Let’s Build Your Dream Project
        </motion.h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-8">
          Get in touch with our expert team and start turning your vision into
          reality.
        </p>
        <a
          href="https://wa.me/237XXXXXXXXX?text=Hello%20Starbuild!%20I%20want%20to%20start%20a%20project."
          target="255682570514"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          <FaPhoneAlt />
          Chat on WhatsApp
        </a>
      </section>
    </div>
  );
}
