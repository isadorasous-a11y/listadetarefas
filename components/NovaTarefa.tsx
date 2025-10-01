// components/NovaTarefa.tsx
'use client';

import { useState, FormEvent } from 'react';

type Props = { onAdd: (titulo: string) => void };

export default function NovaTarefa({ onAdd }: Props) {
  const [valor, setValor] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const titulo = valor.trim();
    if (!titulo) return;
    onAdd(titulo);
    setValor('');
  }

  const invalido = valor.trim().length === 0;

  return (
    <form onSubmit={handleSubmit} aria-label="form-nova-tarefa">
      <input
        type="text"
        placeholder="Digite a tarefa"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        aria-label="input-nova-tarefa"
      />
      <button type="submit" disabled={invalido}>
        Adicionar
      </button>
    </form>
  );
}
