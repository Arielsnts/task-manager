
"use client";

import { useState, useActionState } from "react";
import {
  updateTask,
  type TaskState,
} from "@/app/actions/tasks";

type Task = {
  id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
};

const initialState: TaskState = {
  success: false,
  message: "",
};

export default function EditTaskForm({ task }: { task: Task }) {
  const [isEditing, setIsEditing] = useState(false);

  const [state, formAction, isPending] = useActionState(
    updateTask,
    initialState
  );

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setIsEditing(!isEditing)}
        className="rounded bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600"
      >
        {isEditing ? "Cancelar edição" : "Editar tarefa"}
      </button>

      {isEditing && (
        <form
          action={formAction}
          className="mt-4 space-y-3 border-t pt-4"
        >
          <input type="hidden" name="id" value={task.id} />

          <div>
            <label htmlFor={`title-${task.id}`}>Título</label>
            <input
              id={`title-${task.id}`}
              name="title"
              defaultValue={task.title}
              required
              maxLength={255}
              className="w-full rounded border p-2"
            />
          </div>

          <div>
            <label htmlFor={`description-${task.id}`}>
              Descrição
            </label>
            <textarea
              id={`description-${task.id}`}
              name="description"
              defaultValue={task.description ?? ""}
              className="w-full rounded border p-2"
            />
          </div>

          <div>
            <label htmlFor={`priority-${task.id}`}>
              Prioridade
            </label>
            <select
              id={`priority-${task.id}`}
              name="priority"
              defaultValue={task.priority}
              className="w-full rounded border p-2"
            >
              <option value="LOW">Baixa</option>
              <option value="MEDIUM">Média</option>
              <option value="HIGH">Alta</option>
            </select>
          </div>

          <div>
            <label htmlFor={`status-${task.id}`}>Status</label>
            <select
              id={`status-${task.id}`}
              name="status"
              defaultValue={task.status}
              className="w-full rounded border p-2"
            >
              <option value="PENDING">Pendente</option>
              <option value="IN_PROGRESS">Em andamento</option>
              <option value="COMPLETED">Concluída</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
          >
            {isPending ? "Salvando..." : "Salvar alterações"}
          </button>

          {state.message && (
            <p
              className={
                state.success ? "text-green-600" : "text-red-600"
              }
            >
              {state.message}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
