export const metadata = {
  title: 'Tarefas EBAC',
  description: 'Exercício Next.js 15 + Testes',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
