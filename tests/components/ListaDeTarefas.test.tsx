import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ListaDeTarefas from '@/components/ListaDeTarefas';

describe('<ListaDeTarefas />', () => {
  it('adiciona a PRIMEIRA tarefa quando inicia vazio (prev.length === 0 → id = 1)', async () => {
    // Cenário 2 (lista vazia): cobre o branch ": 1"
    render(<ListaDeTarefas initialTasks={[]} />);

    // total inicial 0
    expect(screen.getByLabelText('total-tarefas')).toHaveTextContent('0');

    const input = screen.getByLabelText('input-nova-tarefa');
    const botao = screen.getByRole('button', { name: /adicionar/i });

    await userEvent.type(input, 'Primeira tarefa');
    await userEvent.click(botao);

    // validações
    expect(screen.getByText('Primeira tarefa')).toBeInTheDocument();
    expect(screen.getByLabelText('total-tarefas')).toHaveTextContent('1');
  });

  it('adiciona tarefa quando JÁ EXISTEM itens (usa Math.max → branch do "?")', async () => {
    // Cenário 1 (já tem itens): cobre o branch "?"
    const iniciais = [
      { id: 10, titulo: 'Uma tarefa' },
      { id: 20, titulo: 'Outra tarefa' },
    ];

    render(<ListaDeTarefas initialTasks={iniciais} />);

    // total inicial 2
    expect(screen.getByLabelText('total-tarefas')).toHaveTextContent('2');

    const input = screen.getByLabelText('input-nova-tarefa');
    const botao = screen.getByRole('button', { name: /adicionar/i });

    await userEvent.type(input, 'Nova após existentes');
    await userEvent.click(botao);

    // validações
    expect(screen.getByText('Nova após existentes')).toBeInTheDocument();
    expect(screen.getByLabelText('total-tarefas')).toHaveTextContent('3');
  });
});
