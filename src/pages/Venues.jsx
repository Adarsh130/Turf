import { useState } from "react";
import { venues as sample } from "../data/sampleData";
import VenueCard from "../components/VenueCard";
import VenueFilter from "../components/VenueFilter";

export default function Venues() {
  const [venues, setVenues] = useState(sample);

  const handleFilter = ({ type, city }) => {
    let filtered = sample;
    if (type) filtered = filtered.filter(v => v.type === type);
    if (city) filtered = filtered.filter(v => v.city.toLowerCase().includes(city.toLowerCase()));
    setVenues(filtered);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Venues</h1>
      <VenueFilter onFilter={handleFilter} />
      <div className="grid md:grid-cols-3 gap-6">
        {venues.map(v => <VenueCard key={v.id} v={v} />)}
      </div>
    </div>
  );
}
