import { motion } from "framer-motion";
import {
  FaHeart,
  FaCoffee,
  FaMapMarkerAlt,
  FaCamera,
} from "react-icons/fa";

function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="text-white"
    >
      {/* Badge */}

      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-pink-500/20 border border-pink-400/30 mb-8">
        <FaHeart className="text-pink-400" />
        <span className="text-pink-300 font-medium">
          Romantic Date Planner
        </span>
      </div>

      {/* Heading */}

      <h1 className="text-6xl font-black leading-tight">
        Create Your
        <br />
        <span className="text-pink-400">
          Perfect Date
        </span>
      </h1>

      {/* Description */}

      <p className="mt-8 text-lg leading-8 text-gray-300 max-w-xl">
        Create a beautiful proposal experience with animations,
        romantic themes and unforgettable memories.
      </p>

      {/* Cards */}

      <div className="grid grid-cols-2 gap-5 mt-12">

        <div className="glass rounded-3xl p-6">

          <FaCoffee className="text-pink-400 text-4xl mb-4" />

          <h3 className="text-xl font-semibold">
            Coffee Date
          </h3>

          <p className="text-gray-300 mt-2">
            Choose your favourite cafe.
          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <FaMapMarkerAlt className="text-purple-400 text-4xl mb-4" />

          <h3 className="text-xl font-semibold">
            Destination
          </h3>

          <p className="text-gray-300 mt-2">
            Pick your dream location.
          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <FaCamera className="text-pink-400 text-4xl mb-4" />

          <h3 className="text-xl font-semibold">
            Memories
          </h3>

          <p className="text-gray-300 mt-2">
            Save beautiful moments forever.
          </p>

        </div>

        <div className="glass rounded-3xl p-6">

          <FaHeart className="text-red-400 text-4xl mb-4" />

          <h3 className="text-xl font-semibold">
            Love
          </h3>

          <p className="text-gray-300 mt-2">
            Make your proposal unforgettable.
          </p>

        </div>

      </div>
    </motion.div>
  );
}

export default HeroSection;