"use client";

import { useState, useActionState } from "react";
import { updateTask, type TaskState } from "@/app/actions/tasks";
import {
  errorTextClass,
  ghostButtonClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  successTextClass,
} from "./ui";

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

// O container usa `contents` para que o botão fique na mesma linha do botão
// "Excluir" (definido no page.tsx) e o formulário ocupe a linha inteira.
export default function EditTaskForm({ task }: { task: Task }) {
  const [isEditing, setIsEditing] = useState(false);

  const [state, formAction, isPending] = useActionState(
    updateTask,
    initialState
  );

  return (
    <div className="contents">
      <button
        type="button"
        onClick={() => setIsEditing(!isEditing)}
        aria-expanded={isEditing}
        className={ghostButtonClass}
      >
        {isEditing ? "Cancelar edição" : "Editar"}
      </button>

      {isEditing && (
        <form
          action={formAction}
          className="order-last mt-2 w-full space-y-4 border-t border-slate-200 pt-4"
        >
          <input type="hidden" name="id" value={task.id} />

          <div>
            <label htmlFor={`title-${task.id}`} className={labelClass}>
              Título
            </label>
            <input
              id={`title-${task.id}`}
              name="title"
              defaultValue={task.title}
              required
              maxLength={255}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor={`description-${task.id}`} className={labelClass}>
              Descrição
            </label>
            <textarea
              id={`description-${task.id}`}
              name="description"
              rows={3}
              defaultValue={task.description ?? ""}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={`priority-${task.id}`} className={labelClass}>
                Prioridade
              </label>
              <select
                id={`priority-${task.id}`}
                name="priority"
                defaultValue={task.priority}
                className={inputClass}
              >
                <option value="LOW">Baixa</option>
                <option value="MEDIUM">Média</option>
                <option value="HIGH">Alta</option>
              </select>
            </div>

            <div>
              <label htmlFor={`status-${task.id}`} className={labelClass}>
                Status
              </label>
              <select
                id={`status-${task.id}`}
                name="status"
                defaultValue={task.status}
                className={inputClass}
              >
                <option value="PENDING">Pendente</option>
                <option value="IN_PROGRESS">Em andamento</option>
                <option value="COMPLETED">Concluída</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={isPending}
              className={primaryButtonClass}
            >
              {isPending ? "Salvando..." : "Salvar alterações"}
            </button>

            {state.message && (
              <p
                role="status"
                className={state.success ? successTextClass : errorTextClass}
              >
                {state.message}
              </p>
            )}
          </div>
        </form>
      )}
    </div>
  );
}