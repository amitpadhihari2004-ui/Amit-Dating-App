import { createContext, useState } from "react";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  const [user, setUser] = useState({
    // User Details
    name: "",
    age: "",
    photo: null,

    // Date Details
    dateType: "",

    // Selected Place Details
    placeName: "",
    placeAddress: "",
    latitude: null,
    longitude: null,
    distance: "",

    // Google Maps Link
    googleMapsUrl: "",
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}