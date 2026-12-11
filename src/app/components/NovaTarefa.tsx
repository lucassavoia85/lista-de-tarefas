"use client";

import { useState, type FormEvent } from "react";

export function NovaTarefa({
  AdiconarTarefa,
}: {
  AdiconarTarefa: (titulo: string) => void;
}) {
  const [titulo, setTitulo] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!titulo.trim()) return;

    AdiconarTarefa(titulo.trim());
    setTitulo("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={titulo}
        placeholder="Digite nova tarefa..."
        className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onChange={(e) => setTitulo(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
      >
        Adicionar
      </button>
    </form>
  );
}
