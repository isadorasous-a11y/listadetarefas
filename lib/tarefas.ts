// lib/tarefas.ts
export type Tarefa = {
  id: number;
  titulo: string;
  concluida?: boolean;
};

const bancoFake: Tarefa[] = [
  { id: 1, titulo: 'Verificar alunos' },
  { id: 2, titulo: 'Passar atividade' },
  { id: 3, titulo: 'Momento de descontração' },
];

export async function getTarefas(): Promise<Tarefa[]> {
  // Simula um fetch; clonamos para evitar mutação externa
  return Promise.resolve([...bancoFake]);
}
