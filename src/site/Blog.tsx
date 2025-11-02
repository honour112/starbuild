import { motion } from "framer-motion";

// Import your images
import project1 from "../assets/IMG-20251027-WA0070.jpg";
import project2 from "../assets/IMG-20251027-WA0074.jpg";
import project3 from "../assets/IMG-20251027-WA0107.jpg";
import project4 from "../assets/IMG-20251027-WA0069.jpg";
import project5 from "../assets/IMG-20251027-WA0072.jpg";

interface Post {
  id: number;
  title: string;
  description: string;
  image: string;
  date: string;
}

export default function Blog() {
  const posts: Post[] = [
    {
      id: 1,
      title: "Luxury Residential Project",
      description: "A modern and sustainable home built for comfort and style.",
      image: project1,
      date: "2025-10-01",
    },
    {
      id: 2,
      title: "Commercial Office Renovation",
      description: "Transforming office spaces into productive environments.",
      image: project2,
      date: "2025-09-15",
    },
    {
      id: 3,
      title: "Community Center Construction",
      description: "A safe and innovative space for community gatherings.",
      image: project3,
      date: "2025-08-20",
    },
    {
      id: 4,
      title: "Luxury Apartment Complex",
      description: "Elegant and functional apartments designed for modern living.",
      image: project4,
      date: "2025-07-10",
    },
    {
      id: 5,
      title: "Industrial Warehouse Build",
      description: "High-quality, durable industrial construction solutions.",
      image: project5,
      date: "2025-06-25",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-4 text-yellow-400"
        >
          Starbuild Projects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-900 text-lg md:text-xl max-w-2xl mx-auto"
        >
          Discover our work and see how Starbuild turns ideas into stunning, durable structures.
        </motion.p>
      </section>

      {/* Blog Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl cursor-pointer"
          >
            <div className="overflow-hidden h-64 md:h-72">
              <img
                src={post.image}
                alt={post.title}
                className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2 text-gray-900">{post.title}</h2>
              <p className="text-gray-600 mb-2">{post.description}</p>
              <p className="text-gray-400 text-sm">{new Date(post.date).toLocaleDateString()}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <section className="mt-20 text-center py-12 bg-yellow-400 rounded-xl max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Want to Build With Us?
        </h2>
        <p className="text-gray-900 mb-6">
          Contact Starbuild today and let’s turn your vision into reality.
        </p>
        <a
          href="tel:+255682570514"
          className="inline-block bg-gray-900 text-yellow-400 px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition"
        >
          Call Us: +255682570514
        </a>
      </section>
    </div>
  );
}
