// import React from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import {
  FaBuilding,
  FaDraftingCompass,
  FaHardHat,
  FaHammer,
  FaTools,
  FaWarehouse,
} from "react-icons/fa";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import your images from the assets folder
import project1 from "../assets/IMG-20251027-WA0074.jpg";
import project2 from "../assets/IMG-20251027-WA0073.jpg";
import project3 from "../assets/IMG-20251027-WA0075.jpg";
import project4 from "../assets/IMG-20251027-WA0113.jpg";
import project5 from "../assets/IMG-20251027-WA0112.jpg";
import project6 from "../assets/IMG-20251027-WA0117.jpg";
import project7 from "../assets/IMG-20251027-WA0116.jpg";
import project8 from "../assets/IMG-20251027-WA0115.jpg";

export default function Services() {
  const projects = [
    project1,
    project2,
    project3,
    project4,
    project5,
    project6,
    project7,
    project8,
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      { breakpoint: 768, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
  };

  const services = [
    {
      icon: <FaBuilding size={40} className="text-yellow-500" />,
      title: "Residential Construction",
      desc: "We build elegant, durable, and modern homes tailored to your lifestyle.",
    },
    {
      icon: <FaWarehouse size={40} className="text-yellow-500" />,
      title: "Commercial Projects",
      desc: "From offices to shopping centers, we create business-ready infrastructures.",
    },
    {
      icon: <FaDraftingCompass size={40} className="text-yellow-500" />,
      title: "Architecture & Design",
      desc: "Our design team crafts innovative, sustainable, and aesthetic building plans.",
    },
    {
      icon: <FaHardHat size={40} className="text-yellow-500" />,
      title: "Renovation & Remodeling",
      desc: "Transforming old spaces into modern, efficient, and inspiring environments.",
    },
    {
      icon: <FaHammer size={40} className="text-yellow-500" />,
      title: "Project Management",
      desc: "End-to-end supervision ensuring quality, timeliness, and budget control.",
    },
    {
      icon: <FaTools size={40} className="text-yellow-500" />,
      title: "Maintenance & Repairs",
      desc: "Reliable maintenance and repair services for lasting performance.",
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gray-900 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 px-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-400">
            Our Services
          </h1>
          <p className="mt-4 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Discover how Starbuild turns ideas into enduring structures.
          </p>
        </motion.div>
        <div className="absolute inset-0 bg-black/60"></div>
      </section>

      {/* CAROUSEL SECTION */}
      <section className="py-20 px-6 md:px-16 bg-gray-100">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12"
        >
          Our Work Gallery
        </motion.h2>

        <Slider {...sliderSettings} className="max-w-7xl mx-auto">
          {projects.map((src, index) => (
            <motion.div key={index} whileHover={{ scale: 1.03 }} className="p-4">
              <div className="overflow-hidden rounded-2xl shadow-lg aspect-[4/3]">
                <img
                  src={src}
                  alt={`Starbuild project ${index + 1}`}
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
                />
              </div>
            </motion.div>
          ))}
        </Slider>
      </section>

      {/* SERVICES GRID */}
      <section className="py-20 px-6 md:px-16 max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12"
        >
          What We Offer
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              <div className="flex items-center justify-center mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900 text-center">
                {service.title}
              </h3>
              <p className="text-gray-600 text-center">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-yellow-400 text-gray-900 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-6"
        >
          Let’s Build Your Dream Project
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg mb-8"
        >
          Partner with Starbuild today and experience world-class craftsmanship and professionalism.
        </motion.p>
        <motion.a
          href="/contact"
          whileHover={{ scale: 1.05 }}
          className="bg-gray-900 text-yellow-400 px-8 py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
        >
          Contact Us
        </motion.a>
      </section>
    </div>
  );
}
