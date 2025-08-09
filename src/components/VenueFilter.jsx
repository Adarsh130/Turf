import { useState } from "react";

export default function VenueFilter({ onFilter }) {
  const [type, setType] = useState("");
  const [city, setCity] = useState("");

  const apply = () => {
    onFilter({ type, city });
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow mb-6" data-aos="fade-right">
      <div className="flex gap-3 flex-wrap">
        <select value={type} onChange={(e) => setType(e.target.value)} className="p-2 border rounded">
          <option value="">All Types</option>
          <option value="Cricket">Cricket</option>
          <option value="Football">Football</option>
        </select>

        <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="p-2 border rounded" />

        <button onClick={apply} className="bg-primary text-white px-4 rounded">Apply</button>
      </div>
    </div>
  );
}
