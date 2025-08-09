export default function Testimonials() {
  const reviews = [
    { name: "Amit", text: "Excellent turf and lights. Easy booking!" },
    { name: "Sneha", text: "Professional coaches. Great experience." }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">What Players Say</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow" data-aos="fade-up">
              <p className="italic">"{r.text}"</p>
              <div className="mt-4 font-semibold">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
