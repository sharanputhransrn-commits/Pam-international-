export function ServiceCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="p-6 bg-white shadow rounded-xl hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p>{desc}</p>
    </div>
  );
}