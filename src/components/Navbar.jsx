import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white shadow sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-primary text-white rounded-md px-3 py-2 font-bold">TurfZone</div>
          
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" className={({isActive}) => isActive ? "text-primary font-semibold" : "text-gray-700"}>Home</NavLink>
          <NavLink to="/venues" className={({isActive}) => isActive ? "text-primary font-semibold" : "text-gray-700"}>Venues</NavLink>
          <NavLink to="/coaches" className={({isActive}) => isActive ? "text-primary font-semibold" : "text-gray-700"}>Coaches</NavLink>
          <NavLink to="/booking" className={({isActive}) => isActive ? "text-primary font-semibold" : "text-gray-700"}>Booking</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? "text-primary font-semibold" : "text-gray-700"}>Contact</NavLink>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/dashboard" className="hidden md:inline px-3 py-2 border rounded">Dashboard</Link>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="flex flex-col py-2 px-4 gap-2">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            <Link to="/venues" onClick={() => setOpen(false)}>Venues</Link>
            <Link to="/coaches" onClick={() => setOpen(false)}>Coaches</Link>
            <Link to="/booking" onClick={() => setOpen(false)}>Booking</Link>
            <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
}
