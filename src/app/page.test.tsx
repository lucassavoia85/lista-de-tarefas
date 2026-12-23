import { render, screen, fireEvent } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("deve renderizar os elementos principais e o contador inicial", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: "Minhas Tarefas" }),
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("Digite nova tarefa..."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Adicionar" }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Total:/)).toBeInTheDocument();


    expect(screen.getByText("Estudar Next.js")).toBeInTheDocument();
    expect(screen.getByText("Escrever testes")).toBeInTheDocument();
     expect(screen.getByText("Total: 2")).toBeInTheDocument();
  });

  it("deve adicionar uma nova tarefa na lista e atualizar o contador", () => {
    render(<HomePage />);

    const totalAntes = screen.getByText(/Total:/).textContent;
    const numeroAntes = Number(totalAntes?.replace("Total:", "").trim() ?? "0");

    const input = screen.getByPlaceholderText("Digite nova tarefa...");
    const botao = screen.getByRole("button", { name: "Adicionar" });

    fireEvent.change(input, { target: { value: "Revisar Jest e RTL" } });
    fireEvent.click(botao);

    expect(screen.getByText("Revisar Jest e RTL")).toBeInTheDocument();
    expect(screen.getByText(`Total: ${numeroAntes + 1}`)).toBeInTheDocument();
  });
});
