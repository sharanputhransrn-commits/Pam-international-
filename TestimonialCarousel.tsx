'use client';
import { useState } from 'react';

const testimonials = [
  { name: "Client A", feedback: "PAM Intl transformed our tax compliance process!" },
  { name: "Client B", feedback: "Reliable and professional audit team." },
  { name: "Client C", feedback: "Their VAT support saved us time and money." }
];

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((index + 1) % testimonials.length);
  const prev = () => setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="px-8 py-12 text-center bg-gray-100">
      <h2 className="text-2xl font-bold mb-6">What Our Clients Say</h2>
      <div className="max-w-xl mx-auto">
        <p className="italic mb-4">"{testimonials[index].feedback}"</p>
        <h3 className="font-semibold">- {testimonials[index].name}</h3>
        <div className="mt-4 space-x-4">
          <button onClick={prev} className="px-4 py-2 bg-gray-300 rounded">Prev</button>
          <button onClick={next} className="px-4 py-2 bg-gray-300 rounded">Next</button>
        </div>
      </div>
    </section>
  );
}