import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useMusic } from "../context/MusicContext";

import {
  FaCoffee,
  FaFilm,
  FaPizzaSlice,
  FaShoppingBag,
  FaTree,
  FaUtensils,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { UserContext } from "../context/UserContext";
import NearbyCard from "../components/NearbyCard";
import { getPlaces } from "../services/locationService";

function DateType() {
  const navigate = useNavigate();

  const { user, setUser } = useContext(UserContext);
  const { playMusic } = useMusic();

  const [city, setCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const cities = [
    "Bhubaneswar",
    "Bangalore",
    "Delhi",
    "Mumbai",
    "Hyderabad",
    "Chennai",
  ];

  useEffect(() => {
    setCity("Bhubaneswar");
    setLoading(false);
  }, []);

  const categories = [
    {
      key: "coffee",
      title: "Coffee",
      icon: <FaCoffee size={30} />,
    },
    {
      key: "movie",
      title: "Movie",
      icon: <FaFilm size={30} />,
    },
    {
      key: "pizza",
      title: "Pizza",
      icon: <FaPizzaSlice size={30} />,
    },
    {
      key: "dinner",
      title: "Dinner",
      icon: <FaUtensils size={30} />,
    },
    {
      key: "shopping",
      title: "Shopping",
      icon: <FaShoppingBag size={30} />,
    },
    {
      key: "park",
      title: "Park",
      icon: <FaTree size={30} />,
    },
    {
      key: "getaway",
      title: "Romantic Getaway",
      icon: <FaMapMarkerAlt size={30} />,
    },
  ];

  async function chooseCategory(category) {
    // Start music on the first user interaction
    await playMusic();

    setSelectedCategory(category);

    const data = getPlaces(city, category);

    setPlaces(data);
  }

  function choosePlace(place) {
    setUser({
      ...user,

      dateType: selectedCategory,

      placeName: place.name,

      placeAddress: place.address,

      rating: place.rating,

      price: place.price,

      vibe: place.vibe,

      googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        place.mapsQuery
      )}`,
    });

    navigate("/final");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-3xl">
        Detecting your city...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-fuchsia-900 py-12 px-6">

      <div className="max-w-7xl mx-auto">

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-5xl font-bold text-white"
        >
          ❤️ Plan Your Perfect Date
        </motion.h1>

        <p className="text-center text-gray-300 mt-5 text-lg">
          Choose a date idea for your special someone.
        </p>

        {/* City */}

        <div className="mt-10 flex justify-center">

          <div className="glass px-6 py-4 rounded-2xl flex items-center gap-3">

            <FaMapMarkerAlt className="text-pink-400" />

            <select
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setPlaces([]);
                setSelectedCategory("");
              }}
              className="bg-transparent text-white outline-none"
            >
              {cities.map((item) => (
                <option
                  key={item}
                  value={item}
                  className="text-black"
                >
                  {item}
                </option>
              ))}
            </select>

          </div>

        </div>

        {/* Categories */}

        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 gap-6 mt-14">

          {categories.map((item) => (

            <motion.div
              key={item.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => chooseCategory(item.key)}
              className={`cursor-pointer rounded-3xl p-8 text-center border transition

              ${
                selectedCategory === item.key
                  ? "bg-pink-500 border-pink-400"
                  : "glass"
              }`}
            >

              <div className="flex justify-center text-white">

                {item.icon}

              </div>

              <h2 className="text-white text-xl mt-5 font-semibold">

                {item.title}

              </h2>

            </motion.div>

          ))}

        </div>

        {/* Places */}

        {places.length > 0 && (

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8 mt-16">

            {places.map((place, index) => (

              <NearbyCard
                key={index}
                place={place}
                category={selectedCategory}
                onChoose={choosePlace}
              />

            ))}

          </div>

        )}

        {selectedCategory && places.length === 0 && (

          <div className="text-center mt-20">

            <h2 className="text-3xl text-white">

              😔 No places found.

            </h2>

            <p className="text-gray-300 mt-4">

              Please try another category or city.

            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default DateType;