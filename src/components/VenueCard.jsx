import { Link } from "react-router-dom";

export default function VenueCard({ v }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden" data-aos="fade-up">
      <img src={v.image} alt={v.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-lg">{v.name}</h3>
        <p className="text-sm text-gray-600">{v.city} • {v.type}</p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="text-primary font-semibold">₹{v.priceDay}/hr</span>
            <span className="text-sm text-gray-500 ml-2">day</span>
          </div>
          <Link to={`/venues/${v.id}`} className="text-accent font-semibold">Details →</Link>
        </div>
      </div>
    </div>
  );
}
