import type { Task } from "@/app/types/task";
import { GerenciadordeTarefas } from "./components/GerenciadordeTarefas";

const tarefasIniciais: Task[] = [];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-100 py-12 px-4">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-slate-800 mb-4">
          Minhas Tarefas
        </h1>
        <GerenciadordeTarefas tarefasIniciais={tarefasIniciais} />
      </div>
    </main>
  );
}
