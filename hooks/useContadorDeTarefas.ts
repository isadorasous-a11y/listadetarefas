// hooks/useContadorDeTarefas.ts
import { useMemo } from 'react';
import type { Tarefa } from '@/lib/tarefas';

export function useContadorDeTarefas(tarefas: Tarefa[]) {
  return useMemo(() => tarefas.length, [tarefas]);
}
