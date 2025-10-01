import { renderHook } from '@testing-library/react';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';
import type { Tarefa } from '@/lib/tarefas';

describe('useContadorDeTarefas', () => {
  it('retorna a quantidade correta e reage a mudanças', () => {
    const inicial: Tarefa[] = [{ id: 1, titulo: 'A' }];

    const { result, rerender } = renderHook(
      ({ arr }) => useContadorDeTarefas(arr),
      { initialProps: { arr: inicial } }
    );

    expect(result.current).toBe(1);

    const novo: Tarefa[] = [...inicial, { id: 2, titulo: 'B' }, { id: 3, titulo: 'C' }];
    rerender({ arr: novo });

    expect(result.current).toBe(3);
  });
});
