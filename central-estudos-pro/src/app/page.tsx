"use client";

import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import StudyItem from "../components/StudyItem";
import Checklist from "../components/Checklist";

export default function Dashboard() {
  const [time] = useState("25:00");

  return (
    <div className="flex h-screen">
      <Sidebar />

      <main className="flex-1 p-6 overflow-y-auto">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg">Hoje é dia de evolução.</h2>
          <input
            placeholder="Buscar..."
            className="bg-zinc-800 px-3 py-1 rounded outline-none"
          />
        </div>

        {/* VISÃO DO DIA */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card title="Tempo hoje" value="2h 30min" />
          <Card title="Meta do dia" value="70%" />
          <Card title="Streak" value="5 dias" />
          <Card title="Foco atual" value="Matemática" />
        </div>

        {/* ESTUDOS */}
        <div className="bg-zinc-900 p-4 rounded mb-6">
          <h3 className="mb-3">Estudos</h3>
          <StudyItem name="Matemática" progress={60} />
          <StudyItem name="Português" progress={40} />
          <StudyItem name="Informática" progress={70} />
        </div>

        {/* SESSÃO */}
        <div className="bg-zinc-900 p-6 rounded text-center mb-6">
          <h3 className="mb-2">Sessão de foco</h3>
          <div className="text-4xl font-bold text-green-400 mb-2">{time}</div>
          <p className="text-sm mb-4">Matemática • Revisão</p>

          <div className="flex justify-center gap-3">
            <button className="px-4 py-1 bg-green-500 rounded">Iniciar</button>
            <button className="px-4 py-1 bg-yellow-500 rounded">Pausar</button>
            <button className="px-4 py-1 bg-red-500 rounded">Finalizar</button>
          </div>
        </div>

        {/* METAS */}
        <div className="bg-zinc-900 p-4 rounded mb-6">
          <h3 className="mb-3">Metas</h3>
          <Checklist text="Estudar 3h" done />
          <Checklist text="Resolver 50 questões" />
          <Checklist text="Revisar conteúdo" />

          <div className="mt-4 h-2 bg-zinc-700 rounded">
            <div className="h-2 bg-green-400 w-[70%] rounded" />
          </div>
        </div>

        {/* ALERTA */}
        <div className="bg-zinc-900 p-4 rounded">
          <p className="text-red-400">
            ⚠ Você está há 2 dias sem estudar Informática
          </p>
          <p className="text-green-400 mt-2">
            💡 Sugestão: focar nisso hoje
          </p>
        </div>

      </main>
    </div>
  );
}