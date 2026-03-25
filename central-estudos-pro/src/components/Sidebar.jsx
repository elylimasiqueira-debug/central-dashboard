export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 p-4 flex flex-col gap-6">
      <h1 className="text-xl font-bold">Sistema</h1>

      <nav className="flex flex-col gap-3 text-sm">
        <button className="hover:text-green-400">🏠 Dashboard</button>
        <button className="hover:text-green-400">📚 Estudos</button>
        <button className="hover:text-green-400">🎯 Metas</button>
        <button className="hover:text-green-400">📈 Evolução</button>
        <button className="hover:text-green-400">⚡ Foco</button>
      </nav>
    </aside>
  );
}