export default function Footer() {
  return (
    <footer className="bg-primary text-white py-8 mt-12">
      <div className="max-w-6xl mx-auto px-4 flex gap-8 flex-col md:flex-row justify-between">
        <div>
          <h3 className="font-bold text-lg">TurfZone</h3>
          <p className="text-sm">Pro sports booking • Venues • Coaches • Events</p>
        </div>

        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="text-sm">📍 Gorakhpur, UP</p>
          <p className="text-sm">📞 +91 98765 43210</p>
        </div>

        <div>
          <h4 className="font-semibold">Quick links</h4>
          <ul className="text-sm mt-2">
            <li>Venues</li>
            <li>Coaches</li>
            <li>Booking</li>
          </ul>
        </div>
      </div>

      <div className="text-center mt-6 text-sm">© {new Date().getFullYear()} TurfZone. All rights reserved.</div>
    </footer>
  );
}
