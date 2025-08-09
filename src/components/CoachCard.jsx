import { Link } from "react-router-dom";

export default function CoachCard({ c }) {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden" data-aos="fade-up">
      <img src={c.image} alt={c.name} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-bold">{c.name}</h3>
        <p className="text-sm text-gray-600">{c.sport} • {c.experience} yrs</p>
        <div className="mt-3 flex items-center justify-between">
          <div className="text-yellow-500">⭐ {c.rating}</div>
          <Link to={`/coaches/${c.id}`} className="text-primary font-semibold">View</Link>
        </div>
      </div>
    </div>
  );
}
