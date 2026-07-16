import { useContext, useRef, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import FloatingHearts from "../components/FloatingHearts";
import { motion } from "framer-motion";
function Home() {
  const { setUser } = useContext(UserContext);

  const navigate = useNavigate();

  const fileRef = useRef();

  const [name, setName] = useState("");

  const [age, setAge] = useState("");

  const [photo, setPhoto] = useState(null);

  const [preview, setPreview] = useState("");

  const submit = (e) => {
    e.preventDefault();

    if (!name || !age || !photo) {
      alert("Please fill all fields.");
      return;
    }

    setUser({
      name,
      age,
      photo: preview,
    });

    navigate("/proposal");
  };

  const upload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setPhoto(file);

    setPreview(URL.createObjectURL(file));
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-fuchsia-950">

      <FloatingHearts />

      <div className="max-w-7xl mx-auto min-h-screen px-6 lg:px-16 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <HeroSection />

        {/* RIGHT */}

        <motion.form
          onSubmit={submit}
         className="bg-white/10 backdrop-blur-3xl border border-white/20 rounded-[35px] p-10 shadow-[0_25px_80px_rgba(0,0,0,0.35)] hover:border-pink-400/40 transition duration-500"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">
            Start Your Journey ❤️
          </h2>


          <div className="flex flex-col gap-6">
            <input
              type="text"
              placeholder="Enter Your Name"
              className="w-full h-16 rounded-2xl px-6 mb-2 bg-white/10 border border-white/20 text-white placeholder:text-gray-300"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="number"
              placeholder="Enter Your Age"
              className="w-full h-16 rounded-2xl px-6 mb-2 bg-white/10 border border-white/20 text-white placeholder:text-gray-300"
              onChange={(e) => setAge(e.target.value)}
            />

           {/* Hidden File Input */}

<input
  ref={fileRef}
  hidden
  type="file"
  accept="image/*"
  onChange={upload}
/>

{/* Photo Preview */}

<div className="flex justify-center">

  <div className="relative">

    {preview ? (

      <img
        src={preview}
        alt="Preview"
        className="w-40 h-40 rounded-full object-cover border-4 border-pink-500 shadow-[0_0_35px_rgba(236,72,153,0.7)]"
      />

    ) : (

      <div className="w-40 h-40 rounded-full border-2 border-dashed border-pink-400 bg-white/5 flex items-center justify-center text-5xl">

        📷

      </div>

    )}

  </div>

</div>

<button
  type="button"
  onClick={() => fileRef.current.click()}
  className="w-full h-16 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 font-bold text-xl hover:scale-[1.02] transition"
>

  {preview ? "🔄 Change Photo" : "📷 Upload Your Photo"}

</button>
            <button
             className="w-full h-16 rounded-2xl mt-4 bg-gradient-to-r from-rose-500 via-pink-500 to-fuchsia-600 text-xl font-bold hover:scale-105 transition"
            >
              Continue ❤️
            </button>

          </div>

        </motion.form>

      </div>

    </div>
  );
}

export default Home;