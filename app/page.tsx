import { getTarefas } from '@/lib/tarefas';
import ListaDeTarefas from '@/components/ListaDeTarefas';

export default async function Page() {
  const tarefas = await getTarefas();
  return <ListaDeTarefas initialTasks={tarefas} />;
}
