import { motion } from "framer-motion";
import {
  FaHeart,
  FaMapMarkerAlt,
  
  FaStar,
  FaMoneyBillWave,
} from "react-icons/fa";

import coffee from "../assets/category/coffee.jpg";
import movie from "../assets/category/movie.jpg";
import pizza from "../assets/category/pizza.jpg";
import dinner from "../assets/category/dinner.jpg";
import shopping from "../assets/category/shopping.jpg";
import park from "../assets/category/park.jpg";
import beach from "../assets/category/beach.jpg";
import getaway from "../assets/category/getaway.jpg";
const images = {
  coffee,
  movie,
  pizza,
  dinner,
  shopping,
  park,
  beach,
  getaway,
};

function NearbyCard({ place, category, onChoose }) {
  const image = images[category] || coffee;

  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    place.mapsQuery
  )}`;

  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-[30px] bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
    >
      {/* Image */}
      <div className="relative">
        <img
          src={image}
          alt={place.name}
          className="h-60 w-full object-cover"
        />

        <div className="absolute top-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
          ❤️ Perfect Date
        </div>
      </div>

      {/* Content */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-white">
          {place.name}
        </h2>

        <div className="flex items-center gap-2 mt-4 text-gray-300">
          <FaMapMarkerAlt className="text-pink-400" />
          <span>{place.address}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">

          <div className="glass rounded-xl p-3 text-center">

            <FaStar className="mx-auto text-yellow-400 mb-2" />

            <p className="text-white font-bold">
              {place.rating}
            </p>

            <span className="text-gray-300 text-sm">
              Rating
            </span>

          </div>

          <div className="glass rounded-xl p-3 text-center">

            <FaMoneyBillWave className="mx-auto text-green-400 mb-2" />

            <p className="text-white font-bold">
              {place.price}
            </p>

            <span className="text-gray-300 text-sm">
              Price
            </span>

          </div>

        </div>

        <div className="mt-6 bg-pink-500/10 border border-pink-500/30 rounded-xl p-4">

          <p className="text-pink-300 text-sm uppercase tracking-widest">
            Romantic Vibe
          </p>

          <h3 className="text-white font-semibold mt-2">
            💕 {place.vibe}
          </h3>

        </div>

      <div className="mt-8">

  <button
    onClick={() => onChoose(place)}
    className="w-full h-14 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold hover:scale-105 transition"
  >
    <FaHeart className="inline mr-2" />
    Choose This Place ❤️
  </button>

</div>

      </div>
    </motion.div>
  );
}

export default NearbyCard;