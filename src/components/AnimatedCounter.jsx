import CountUp from "react-countup";

export default function AnimatedCounter({ label, value }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center" data-aos="zoom-in">
      <div className="text-3xl font-bold">
        <CountUp end={value} duration={1.8} />
      </div>
      <div className="text-gray-500 mt-2">{label}</div>
    </div>
  );
}
