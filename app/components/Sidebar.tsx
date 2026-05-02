export default function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-[#020617] p-4">
      <h2 className="text-xl font-bold mb-6 text-white">NEXA</h2>

      <nav className="flex flex-col gap-3">
        <button className="bg-purple-600 p-2 rounded text-white">
          Início
        </button>
        <button className="text-gray-400">Roadmap</button>
        <button className="text-gray-400">Cursos</button>
        <button className="text-gray-400">Missões</button>
      </nav>
    </aside>
  );
}