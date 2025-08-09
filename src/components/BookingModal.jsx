import { useState } from "react";

export default function BookingModal({ open, onClose, venue }) {
  const [form, setForm] = useState({ name: "", date: "", time: "", hours: 1 });

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    // TODO: integrate backend / payment
    alert(`Booked ${venue.name} for ${form.name} on ${form.date} at ${form.time}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold">Book: {venue.name}</h2>
        <form className="mt-4 space-y-3" onSubmit={submit}>
          <input required placeholder="Your name" className="w-full p-2 border rounded" value={form.name} onChange={e => setForm({...form, name: e.target.value})}/>
          <input required type="date" className="w-full p-2 border rounded" value={form.date} onChange={e=>setForm({...form, date: e.target.value})}/>
          <input required type="time" className="w-full p-2 border rounded" value={form.time} onChange={e=>setForm({...form, time: e.target.value})}/>
          <div className="flex justify-between items-center">
            <label>Hours</label>
            <input type="number" min={1} max={6} value={form.hours} onChange={e=>setForm({...form, hours: Number(e.target.value)})} className="w-20 p-2 border rounded"/>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-primary text-white rounded">Pay & Book</button>
          </div>
        </form>
      </div>
    </div>
  );
}
