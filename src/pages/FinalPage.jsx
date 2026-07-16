import { useContext, useEffect } from "react";
import { UserContext } from "../context/UserContext";
import Confetti from "react-confetti";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaMapMarkedAlt,
  FaHeart,
  FaStar,
  FaMoneyBillWave,
} from "react-icons/fa";

function FinalPage() {
  const { user } = useContext(UserContext);

  

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-fuchsia-900 flex items-center justify-center px-6">

      <Confetti recycle={false} numberOfPieces={250} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-4xl bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[35px] p-10 shadow-2xl"
      >

        <motion.img
          src={user.photo}
          alt={user.name}
          animate={{ scale: [1, 1.08, 1] }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="w-48 h-48 object-cover rounded-full mx-auto border-4 border-pink-500 shadow-[0_0_40px_rgba(236,72,153,.8)]"
        />

        <h1 className="text-5xl font-bold text-white text-center mt-8">
          Thank You {user.name} ❤️
        </h1>

        <p className="text-center text-gray-300 text-xl mt-4">
          You just made my day 💖
        </p>

        <div className="glass rounded-3xl mt-10 p-8">

          <h2 className="text-3xl font-bold text-center text-pink-400 mb-8">
            ❤️ Our Date Invitation ❤️
          </h2>

          <div className="space-y-6 text-lg">

            <div className="flex items-center gap-3 text-white">
              <FaHeart className="text-pink-400" />
              <span>
                <strong>Date Type :</strong> {user.dateType}
              </span>
            </div>

            <div className="flex items-center gap-3 text-white">
              <FaMapMarkerAlt className="text-pink-400" />
              <span>
                <strong>Place :</strong> {user.placeName}
              </span>
            </div>

            <div className="flex items-center gap-3 text-white">
              <FaMapMarkerAlt className="text-pink-400" />
              <span>
                <strong>Address :</strong> {user.placeAddress}
              </span>
            </div>

            <div className="flex items-center gap-3 text-white">
              <FaStar className="text-yellow-400" />
              <span>
                <strong>Rating :</strong> {user.rating}
              </span>
            </div>

            <div className="flex items-center gap-3 text-white">
              <FaMoneyBillWave className="text-green-400" />
              <span>
                <strong>Price :</strong> {user.price}
              </span>
            </div>

            <div className="flex items-center gap-3 text-white">
              💕
              <span>
                <strong>Vibe :</strong> {user.vibe}
              </span>
            </div>

          </div>

          {user.googleMapsUrl && (
            <a
              href={user.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-3 h-14 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white font-bold hover:scale-105 transition"
            >
              <FaMapMarkedAlt />
              Open in Google Maps
            </a>
          )}

        </div>

        <motion.h2
          animate={{ scale: [1, 1.08, 1] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="text-center text-4xl font-bold text-pink-400 mt-10"
        >
          ❤️ See You Soon ❤️
        </motion.h2>

      </motion.div>

    </div>
  );
}

export default FinalPage;