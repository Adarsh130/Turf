import { useState } from "react";
import BookingModal from "../components/BookingModal";
import { venues } from "../data/sampleData";
import VenueCard from "../components/VenueCard";

export default function Booking() {
  const [selected, setSelected] = useState(venues[0]);
  const [open, setOpen] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Booking</h1>
      <p className="mb-6 text-gray-600">Select a venue and click "Book Now". (Demo booking without payments)</p>

      <div className="grid md:grid-cols-3 gap-6">
        {venues.map(v => (
          <div key={v.id}>
            <VenueCard v={v} />
            <div className="mt-2 flex gap-2">
              <button onClick={() => { setSelected(v); setOpen(true); }} className="bg-accent px-3 py-2 rounded text-white">Book</button>
              <button className="border px-3 py-2 rounded">Contact</button>
            </div>
          </div>
        ))}
      </div>

      <BookingModal open={open} onClose={() => setOpen(false)} venue={selected} />
    </div>
  );
}
