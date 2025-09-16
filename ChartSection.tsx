'use client';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { month: "Jan", clients: 20 },
  { month: "Feb", clients: 35 },
  { month: "Mar", clients: 50 },
  { month: "Apr", clients: 70 },
  { month: "May", clients: 90 },
];

export function ChartSection() {
  return (
    <section className="px-8 py-12">
      <h2 className="text-2xl font-bold mb-6 text-center">Our Growth</h2>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line type="monotone" dataKey="clients" stroke="#2563eb" strokeWidth={3} />
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}