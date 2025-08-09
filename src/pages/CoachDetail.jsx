import { useParams } from "react-router-dom";
import { coaches } from "../data/sampleData";

export default function CoachDetail() {
  const { id } = useParams();
  const coach = coaches.find(c => c.id === id) || coaches[0];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="flex gap-6">
        <img src={coach.image} alt={coach.name} className="w-48 h-48 object-cover rounded" />
        <div>
          <h1 className="text-2xl font-bold">{coach.name}</h1>
          <p className="text-gray-600">{coach.sport} coach • {coach.experience} years</p>
          <p className="mt-4">Rating: ⭐ {coach.rating}</p>
          <div className="mt-6">
            <button className="bg-primary px-4 py-2 rounded text-white">Hire Coach</button>
          </div>
        </div>
      </div>
    </div>
  );
}
