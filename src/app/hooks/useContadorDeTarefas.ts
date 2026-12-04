import type { Task }  from "@/app/types/task"

export function useContadorDeTarefas (task: Task[]) {
    return{
total:task.length,
    };
   
}