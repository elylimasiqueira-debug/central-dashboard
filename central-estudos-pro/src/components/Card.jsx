export default function Card({ title, value }) {
  return (
    <div className="bg-zinc-900 p-4 rounded">
      <p className="text-sm text-zinc-400">{title}</p>
      <h3 className="text-xl font-bold text-green-400">{value}</h3>
    </div>
  );
}