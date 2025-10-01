// components/ListaDeTarefas.tsx
'use client';

import { useState } from 'react';
import NovaTarefa from './NovaTarefa';
import type { Tarefa } from '@/lib/tarefas';
import { useContadorDeTarefas } from '@/hooks/useContadorDeTarefas';

type Props = { initialTasks: Tarefa[] };

export default function ListaDeTarefas({ initialTasks }: Props) {
  const [tarefas, setTarefas] = useState<Tarefa[]>(initialTasks);
  const total = useContadorDeTarefas(tarefas);

  function handleAdd(titulo: string) {
    setTarefas((prev) => {
      const nextId = prev.length ? Math.max(...prev.map((t) => t.id)) + 1 : 1;
      return [...prev, { id: nextId, titulo }];
    });
  }

  return (
    <div>
      <h1>Minhas Tarefas</h1>

      <NovaTarefa onAdd={handleAdd} />

      <p>
        Total: <span aria-label="total-tarefas">{total}</span>
      </p>

      <ul>
        {tarefas.map((t) => (
          <li key={t.id}>{t.titulo}</li>
        ))}
      </ul>
    </div>
  );
}
