export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4">Contact us</h1>
      <p className="text-gray-600 mb-6">For venue partnerships, coaching enquiries, or corporate bookings reach out.</p>

      <form className="bg-white p-6 rounded-lg shadow">
        <div className="grid md:grid-cols-2 gap-4">
          <input className="p-2 border rounded" placeholder="Your name" />
          <input className="p-2 border rounded" placeholder="Email" />
          <input className="p-2 border rounded md:col-span-2" placeholder="Subject" />
          <textarea className="p-2 border rounded md:col-span-2" rows={5} placeholder="Message" />
        </div>
        <div className="mt-4 text-right">
          <button className="bg-primary text-white px-4 py-2 rounded">Send message</button>
        </div>
      </form>

      <div className="mt-8">
        <h4 className="font-semibold">Location</h4>
        <p className="text-sm text-gray-600">Gorakhpur, Uttar Pradesh</p>
      </div>
    </div>
  );
}
