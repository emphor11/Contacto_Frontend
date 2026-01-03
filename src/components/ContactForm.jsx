// ContactForm.jsx
import { useState } from "react"

const ContactForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const isValid =
    form.name &&
    form.phone &&
    (!form.email || /\S+@\S+\.\S+/.test(form.email));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(import.meta.env.VITE_Backend_URI, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    onAdd(data);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-lg px-6 py-8">
    <h2 className="text-2xl font-[Avenir] font-semibold text-gray-800 text-center mb-6">Add Contact</h2>
    <form onSubmit={handleSubmit} className="space-y-4">
      <input placeholder="Name *" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })} 
        className="w-full rounded-lg font-[Avenir]  border border-gray-200 px-4 py-3 text-sm text-gray-700
      placeholder-gray-400 placeholder:font-[Avenir] focus:outline-none focus:ring-2 focus:ring-indigo-500"/>

      <input placeholder="Email *"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })} 
        className="w-full rounded-lg font-[Avenir] border border-gray-200 px-4 py-3 text-sm text-gray-700
        placeholder-gray-400 placeholder:font-[Avenir]  focus:outline-none focus:ring-2 focus:ring-indigo-500"/>

      <input placeholder="Phone *"
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })} 
        className="w-full rounded-lg font-[Avenir] border border-gray-200 px-4 py-3 text-sm text-gray-700
        placeholder-gray-400 placeholder:font-[Avenir]  focus:outline-none focus:ring-2 focus:ring-indigo-500"/>

      <textarea placeholder="Message"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })} 
        className="w-full resize-none rounded-lg font-[Avenir] border border-gray-200 px-4 py-3 text-sm text-gray-700
      placeholder-gray-400 placeholder:font-[Avenir]  focus:outline-none focus:ring-2 focus:ring-indigo-500"/>

      <button disabled={!isValid}
      className={`w-full rounded-lg py-3 text-sm font-medium text-white transition
        ${
          isValid
            ? "bg-indigo-600 hover:bg-indigo-700"
            : "bg-gray-300 cursor-not-allowed"
        }`}>Submit</button>
    </form>
    </div>
  );
};

export default ContactForm;
