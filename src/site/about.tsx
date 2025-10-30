import { motion } from "framer-motion";
import { FaHandshake, FaTools, FaRegClock, FaHardHat } from "react-icons/fa";
import AboutImg from "../assets/IMG-20251027-WA0108.jpg";
import nextimg from "../assets/IMG-20251027-WA0125.jpg";

export default function About() {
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
            About Starbuild
          </h1>
          <p className="mt-4 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Excellence in every brick, passion in every design, and trust in every project.
          </p>
        </motion.div>
        <div className="absolute inset-0 bg-black/60"></div>
      </section>

      {/* COMPANY STORY */}
      <section className="py-20 px-6 md:px-16 flex flex-col-reverse md:flex-row items-center gap-10 max-w-7xl mx-auto">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Building Dreams, Shaping the Future
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            At <span className="font-semibold text-yellow-500">Starbuild Construction</span>, 
            we transform visions into reality with unmatched expertise and precision. 
            For over a decade, our dedicated team has designed and constructed iconic structures 
            that define quality and innovation across Africa.
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            From residential complexes to industrial sites, we build with passion, 
            sustainability, and a deep respect for safety standards. Our goal is simple: 
            to create spaces that inspire and endure.
          </p>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <img
            src={nextimg}
            alt="Starbuild construction site"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </motion.div>
      </section>

      {/* OUR VALUES */}
      <section className="py-20 bg-gray-100 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-12"
        >
          Our Core Values
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-4 max-w-6xl mx-auto px-6">
          {[
            {
              icon: <FaHandshake size={40} className="text-yellow-500 mx-auto" />,
              title: "Integrity",
              text: "We uphold honesty and transparency in every project and partnership.",
            },
            {
              icon: <FaTools size={40} className="text-yellow-500 mx-auto" />,
              title: "Excellence",
              text: "Precision and quality guide everything we build and design.",
            },
            {
              icon: <FaRegClock size={40} className="text-yellow-500 mx-auto" />,
              title: "Reliability",
              text: "We deliver on time, every time — exceeding client expectations.",
            },
            {
              icon: <FaHardHat size={40} className="text-yellow-500 mx-auto" />,
              title: "Safety",
              text: "Our people and communities’ well-being come first on every site.",
            },
          ].map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition"
            >
              {value.icon}
              <h3 className="text-xl font-semibold mt-4 mb-2 text-gray-900">{value.title}</h3>
              <p className="text-gray-600">{value.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 text-center px-6 md:px-16">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900 mb-8"
        >
          Why Choose Starbuild?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-3xl mx-auto text-lg text-gray-600 leading-relaxed"
        >
          From blueprint to reality, Starbuild combines technology, craftsmanship, and 
          experience to deliver construction projects that stand the test of time. 
          Our customer-first approach and commitment to sustainability make us one of 
          Africa’s most trusted construction companies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12"
        >
          <img
            src={AboutImg}
            alt="Starbuild team working"
            className="rounded-2xl shadow-lg w-full max-w-5xl mx-auto object-cover"
          />
        </motion.div>
      </section>
    </div>
  );
}
