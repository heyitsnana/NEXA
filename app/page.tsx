import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-[#0f172a] min-h-screen p-6 text-white">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      </main>
    </div>
  );
}

import Card from "./components/Card";

<div className="grid grid-cols-3 gap-4 mb-6">
  <Card title="Nível" value="5" />
  <Card title="XP" value="1200" />
  <Card title="Progresso" value="45%" />
</div>

import ProgressBar from "./components/ProgressBar";

<div className="mb-6">
  <p className="mb-2">Progresso geral</p>
  <ProgressBar progress={45} />
</div>

import Journey from "./components/Journey";

<Journey />

import Link from "next/link";

<Link href="/login">
  <button className="mb-4 bg-purple-600 px-4 py-2 rounded">
    Ir para login
  </button>
</Link>

