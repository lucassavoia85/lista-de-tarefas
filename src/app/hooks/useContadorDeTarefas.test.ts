import { useContadorDeTarefas } from "./useContadorDeTarefas";
import type { Task } from "@/app/types/task";
import { renderHook } from  "@testing-library/react";


describe ("useContadorDeTarefas", () =>{
     it ("Deve retornar total 0 quando a lista de tarefas estiver vazia", () =>{
        const tarefas: Task[] = [];
        
       const { result }  = renderHook(() => useContadorDeTarefas(tarefas));

        expect(result.current.total).toBe(0);
    })

    it("Deve retornar a quantidade correta da lista", ()=>{
        const tarefas:Task[] = [
            {id:"1", title:"Estudar Jest", complement:false},
            {id:"2", title:"Estudar Next", complement:true},
        ];
        const { result }  = renderHook(() => useContadorDeTarefas(tarefas));
        expect(result.current.total).toBe(2);
    });
});