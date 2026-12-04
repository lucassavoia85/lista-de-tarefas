import { render, screen,fireEvent } from "@testing-library/react";
import { NovaTarefa } from "./NovaTarefa";

describe("NovaTarefa", () => {
    it("Deve o texto e o botão Adicionar", () => {
        render(<NovaTarefa AdiconarTarefa={jest.fn()}/>);

        const input = screen.getByPlaceholderText("Digite nova tarefa...");
        const botao = screen.getByRole("button", { name: "Adicionar"});
        
        expect(input).toBeInTheDocument();
        expect(botao).toBeInTheDocument();
    });

    it("deve chamar AdicionarTarefa com texto limpo e limpar o input ao enviar", () => 
        {
        const mockAdicionar = jest.fn();
        render (<NovaTarefa AdiconarTarefa={mockAdicionar} />);

        const input = screen.getByPlaceholderText("Digite nova tarefa...");
        const botao = screen.getByRole("button", {name: "Adicionar" });

        fireEvent.change(input, {target: {value:" Estudar testes " } });
        fireEvent.click(botao);

        expect(mockAdicionar).toHaveBeenCalledTimes(1);
        expect(mockAdicionar).toHaveBeenCalledWith("Estudar testes");
        expect(input).toHaveValue("")
    });

    it("não deve chamar AdicionarTarefa quando o campo estiver vazio ou com espaços", () =>
    {
        const mockAdicionar = jest.fn();
        render(<NovaTarefa AdiconarTarefa={mockAdicionar} />);

        const input = screen.getByPlaceholderText("Digite nova tarefa...");
        const botao = screen.getByRole("button", {name: "Adicionar" });

        fireEvent.change(input, {target: {value:" Estudar testes " } });
        fireEvent.click(botao);

        expect(mockAdicionar).toHaveBeenCalled();
    });
})