import { render, screen, fireEvent } from '@testing-library/react';
import NovaTarefa from '@/components/NovaTarefa';

describe('<NovaTarefa />', () => {
  it('desabilita o botão quando o input está vazio', () => {
    render(<NovaTarefa onAdd={() => {}} />);
    const button = screen.getByRole('button', { name: /adicionar/i });
    expect(button).toBeDisabled();
  });

  it('habilita o botão, envia e limpa o input', () => {
    const onAdd = jest.fn();
    render(<NovaTarefa onAdd={onAdd} />);

    const input = screen.getByLabelText('input-nova-tarefa') as HTMLInputElement;
    const form = screen.getByRole('form', { name: /form-nova-tarefa/i });
    const button = screen.getByRole('button', { name: /adicionar/i });

    fireEvent.change(input, { target: { value: '  Nova tarefa  ' } });
    expect(button).not.toBeDisabled();

    fireEvent.submit(form);
    expect(onAdd).toHaveBeenCalledWith('Nova tarefa');
    expect(input.value).toBe('');
  });

  it('não envia strings em branco', () => {
    const onAdd = jest.fn();
    render(<NovaTarefa onAdd={onAdd} />);

    const input = screen.getByLabelText('input-nova-tarefa');
    const form = screen.getByRole('form', { name: /form-nova-tarefa/i });

    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(form);

    expect(onAdd).not.toHaveBeenCalled();
  });
});
