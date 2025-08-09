import HeroSlider from "../components/HeroSlider";
import AnimatedCounter from "../components/AnimatedCounter";
import Testimonials from "../components/Testimonials";
import { venues } from "../data/sampleData";
import VenueCard from "../components/VenueCard";

export default function Home() {
  const stats = [
    { label: "Venues", value: 120 },
    { label: "Coaches", value: 45 },
    { label: "Bookings", value: 3200 },
  ];

  return (
    <>
      <HeroSlider />
      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((s, i) => <AnimatedCounter key={i} label={s.label} value={s.value} />)}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Top Venues</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {venues.map(v => <VenueCard key={v.id} v={v} />)}
          </div>
        </div>
      </section>

      <Testimonials />
    </>
  );
}
