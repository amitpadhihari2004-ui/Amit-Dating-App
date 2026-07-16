import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useMusic } from "../context/MusicContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Proposal() {
  const { user } = useContext(UserContext);
  const { playMusic } = useMusic();

  const navigate = useNavigate();

  const messages = [
    "🥺 Please think again...",
    "😭 Don't break my heart.",
    "🌹 I bought flowers for you.",
    "❤️ One more chance?",
    "🤣 Wrong button.",
    "😅 Nice try.",
    "💖 You are too cute to say No.",
    "Mission Failed.",
    "Error 404: No button not found.",
  ];

  const [message, setMessage] = useState(
    "Would you like to go on a date with me?"
  );

  const [yesScale, setYesScale] = useState(1);

  const [noPosition, setNoPosition] = useState({
    x: 0,
    y: 0,
  });

  const moveNoButton = () => {
    const x = Math.floor(Math.random() * 300) - 150;
    const y = Math.floor(Math.random() * 250) - 125;

    setNoPosition({ x, y });

    setYesScale((prev) => prev + 0.08);

    setMessage(
      messages[Math.floor(Math.random() * messages.length)]
    );
  };

  const handleYes = async () => {
    await playMusic();
    navigate("/date");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-fuchsia-900 flex items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl rounded-[35px] bg-white/10 backdrop-blur-3xl border border-white/20 p-12 text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="text-8xl mb-8"
        >
          ❤️
        </motion.div>

        <h1 className="text-5xl font-bold text-white">
          Hi {user?.name || "Beautiful"} 💖
        </h1>

        <p className="text-gray-300 text-xl mt-8 mb-12">
          {message}
        </p>

        <div className="relative flex justify-center gap-8 h-40">

          <motion.button
            whileHover={{ scale: 1.08 }}
            animate={{ scale: yesScale }}
            onClick={handleYes}
            className="h-16 px-12 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-xl font-bold text-white shadow-xl"
          >
            💚 YES
          </motion.button>

          <motion.button
            animate={{
              x: noPosition.x,
              y: noPosition.y,
            }}
            transition={{ duration: 0.25 }}
            onMouseEnter={moveNoButton}
            className="absolute h-16 px-12 rounded-2xl bg-gray-700 text-white text-xl font-bold"
          >
            💔 NO
          </motion.button>

        </div>

      </motion.div>

    </div>
  );
}

export default Proposal;