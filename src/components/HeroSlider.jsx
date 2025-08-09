import Slider from "react-slick";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "Book the Best Turf in Town",
    subtitle: "Cricket & Football turf, lights, coaches & more.",
    image: "/turf.jpg",
    cta: "/venues"
  },
  {
    title: "Professional Coaches Available",
    subtitle: "Improve your game with certified coaches.",
    image: "/turf2.jpg",
    cta: "/coaches"
  }
];

export default function HeroSlider() {
  const settings = {
    dots: true,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 5000,
    fade: true
  };

  return (
    <section className="relative">
      <Slider {...settings}>
        {slides.map((s, idx) => (
          <div key={idx} className="relative h-[70vh]">
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${s.image})` }} />
            <div className="absolute inset-0 hero-overlay flex items-center">
              <div className="max-w-6xl mx-auto px-6">
                <div className="text-white max-w-xl" data-aos="fade-right">
                  <h1 className="text-3xl md:text-5xl font-bold">{s.title}</h1>
                  <p className="mt-4 text-lg">{s.subtitle}</p>
                  <Link to={s.cta} className="inline-block mt-6 bg-accent px-5 py-3 rounded font-semibold">
                    Explore
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
