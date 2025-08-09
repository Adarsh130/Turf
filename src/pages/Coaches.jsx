import { coaches } from "../data/sampleData";
import CoachCard from "../components/CoachCard";

export default function Coaches() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Coaches</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {coaches.map(c => <CoachCard key={c.id} c={c} />)}
      </div>
    </div>
  );
}
