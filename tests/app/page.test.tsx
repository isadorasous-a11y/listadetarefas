import { render, screen } from '@testing-library/react';

describe('Página / (Server Component)', () => {
  it('renderiza tarefas iniciais sem mock de API externa', async () => {
    // Import dinâmico do módulo da página (async Server Component)
    const pageModule = await import('@/app/page');
    const Page = pageModule.default;

    const ui = await Page(); // retorna JSX
    render(ui);

    expect(
      screen.getByRole('heading', { name: /minhas tarefas/i })
    ).toBeInTheDocument();

    expect(screen.getByText('Verificar alunos')).toBeInTheDocument();
    expect(screen.getByText('Passar atividade')).toBeInTheDocument();
    expect(screen.getByText('Momento de descontração')).toBeInTheDocument();

    expect(screen.getByLabelText('total-tarefas')).toHaveTextContent('3');
  });
});
