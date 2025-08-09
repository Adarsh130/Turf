import { useParams } from "react-router-dom";
import { venues } from "../data/sampleData";
import { useState, useEffect } from "react";
import BookingModal from "../components/BookingModal";
import AOS from "aos";
import "aos/dist/aos.css";

export default function VenueDetail() {
  const { id } = useParams();
  const venue = venues.find((v) => String(v.id) === id) || venues[0];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* Main Venue Info */}
      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* Image */}
        <div data-aos="fade-right">
          <img
            src={venue.image}
            alt={venue.name}
            className="w-full h-96 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Details */}
        <div data-aos="fade-left">
          <h1 className="text-4xl font-bold text-gray-900">{venue.name}</h1>
          <p className="mt-2 text-lg text-gray-600">
            📍 {venue.city} • {venue.type}
          </p>
          <p className="mt-2 text-yellow-500 text-lg font-semibold">
            ⭐ {venue.rating} / 5.0
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed">
            {venue.description ||
              "Experience premium sports facilities with world-class amenities, well-maintained turf, and top-notch lighting for both day and night matches."}
          </p>

          {/* Price */}
          <p className="mt-4 text-2xl font-bold text-accent">
            ₹ {venue.price || "1200"} / hour
          </p>

          {/* Features */}
          <div className="mt-6">
            <h4 className="font-semibold text-lg">🏟 Venue Features</h4>
            <ul className="mt-2 list-disc ml-6 text-gray-700 space-y-1">
              {venue.features?.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setOpen(true)}
              className="bg-accent hover:bg-accent-dark px-6 py-3 rounded-lg text-white shadow-md transition"
            >
              Book Now
            </button>
            <button className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
              Contact Venue
            </button>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-12" data-aos="fade-up">
        <h2 className="text-2xl font-bold mb-4">📍 Location</h2>
        <iframe
          title="venue-map"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(
            venue.city
          )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          className="w-full h-72 rounded-lg shadow-lg"
          loading="lazy"
        ></iframe>
      </div>

      {/* Booking Modal */}
      <BookingModal open={open} onClose={() => setOpen(false)} venue={venue} />
    </div>
  );
}
