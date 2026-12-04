import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Gerenciador de Tarefas",
  description: "Salve aqui a suas Tarefas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>
        {children}
      </body>
    </html>
  );
}
