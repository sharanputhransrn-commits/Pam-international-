'use client';
import { useState } from 'react';

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted! We will get back to you soon.");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="name" placeholder="Your Name" onChange={handleChange} className="w-full p-2 border rounded" />
      <input type="email" name="email" placeholder="Your Email" onChange={handleChange} className="w-full p-2 border rounded" />
      <input name="service" placeholder="Service Interested In" onChange={handleChange} className="w-full p-2 border rounded" />
      <textarea name="message" placeholder="Your Message" onChange={handleChange} className="w-full p-2 border rounded h-32" />
      <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded">Send</button>
    </form>
  );
}