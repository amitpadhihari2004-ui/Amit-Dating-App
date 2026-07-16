import { places } from "../data/places";

export function getUserCity() {
  return Promise.resolve("Bhubaneswar");
}

export function getPlaces(city, category) {
  if (!places[city]) {
    city = "Bhubaneswar";
  }

  return places[city][category] || [];
}

export function getGoogleMapLink(place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    place.mapsQuery
  )}`;
}