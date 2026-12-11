"use client";
import { useState } from "react";
import type { Task } from "@/app/types/task";
import { useContadorDeTarefas } from "@/app/hooks/useContadorDeTarefas";
import { NovaTarefa } from "@/app/components/NovaTarefa";

export function GerenciadordeTarefas({
  tarefasIniciais = [],
}: {
  tarefasIniciais?: Task[];
}) {
  const [tarefa, setTarefa] = useState<Task[]>(tarefasIniciais);
  const { total } = useContadorDeTarefas(tarefa);

  function handleAdicionarTarefa(titulo: string) {
    const nova: Task = {
      id: String(Date.now()),
      title: titulo,
      complement: false,
    };
    setTarefa((prev) => [...prev, nova]);
  }

  function handleAlternarTarefa(id: string) {
    setTarefa((prev) =>
      prev.map((tarefa) =>
        tarefa.id === id
          ? { ...tarefa, complement: !tarefa.complement }
          : tarefa,
      ),
    );
  }

  function handleRemoverTarefa(id: string) {
    setTarefa((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div>
      <p>Total: {total}</p>
      <NovaTarefa AdiconarTarefa={handleAdicionarTarefa} />
      <ul>
        {tarefa.map((tarefa) => (
          <li
            key={tarefa.id}
            className="flex items-center justify-between gap-2 bg-slate-50 px-3 py-2 rounded-lg"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={tarefa.complement}
                onChange={() => handleAlternarTarefa(tarefa.id)}
              />

              <span className={tarefa.complement ? "line-through" : ""}>
                {tarefa.title}
              </span>
            </div>

            {tarefa.complement && (
              <button
                type="button"
                onClick={() => handleRemoverTarefa(tarefa.id)}
                className="text-xs font-medium text-red-600 hover:text-white hover:bg-red-200 px-2.5 py-1 rounded-md transition cursoir-pointer"
              >
                Remover
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
