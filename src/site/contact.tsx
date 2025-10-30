import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import HeroImage from "../assets/IMG-20251027-WA0121.jpg"; // put your hero image in src/assets/

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* HERO SECTION */}
      <section
        className="relative h-[50vh] flex items-center justify-center text-center text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${HeroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="px-6 relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-yellow-400">
            Get In Touch
          </h1>
          <p className="mt-4 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Have a project in mind? Reach out to the Starbuild team today.
          </p>
        </motion.div>
      </section>

      {/* CONTACT INFO */}
      <section className="py-16 px-6 md:px-16 max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <FaPhoneAlt className="text-yellow-500 mx-auto text-3xl mb-4" />
          <h3 className="font-semibold text-xl mb-2">Call Us</h3>
          <p className="text-gray-600">+255 682 570 514</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <FaEnvelope className="text-yellow-500 mx-auto text-3xl mb-4" />
          <h3 className="font-semibold text-xl mb-2">Email Us</h3>
          <p className="text-gray-600">contact@starbuild.com</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <FaMapMarkerAlt className="text-yellow-500 mx-auto text-3xl mb-4" />
          <h3 className="font-semibold text-xl mb-2">Location</h3>
          <p className="text-gray-600">Location TBD</p>
        </motion.div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-16 px-6 md:px-16 max-w-3xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-8"
        >
          Send Us a Message
        </motion.h2>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-6"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              placeholder="Your Name"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              placeholder="Your Email"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition resize-none"
              rows={5}
              placeholder="Your Message"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
          >
            Send Message
          </button>
        </motion.form>
      </section>

      {/* CTA SECTION */}
      <section className="py-16 bg-gray-900 text-white text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-4"
        >
          Ready to Start Your Project?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-2xl mx-auto mb-6"
        >
          Contact Starbuild today and let’s bring your vision to life with excellence and precision.
        </motion.p>
        <motion.a
          href="https://wa.me/255682570514?text=Hello%20Starbuild!%20I%20want%20to%20start%20a%20project."
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition"
        >
          <FaPhoneAlt />
          Chat on WhatsApp
        </motion.a>
      </section>
    </div>
  );
}
