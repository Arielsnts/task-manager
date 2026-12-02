
"use client";

import { useActionState } from "react";
import {
  createTask,
  type TaskState,
} from "@/app/actions/tasks";

const initialState: TaskState = {
  success: false,
  message: "",
};

export default function TaskForm() {
  const [state, formAction, isPending] = useActionState(
    createTask,
    initialState
  );

  return (
    <form action={formAction} className="space-y-4 rounded border p-4">
      <h2 className="text-lg font-semibold">
        Nova tarefa
      </h2>

      <div>
        <label htmlFor="title" className="mb-1 block">
          Título
        </label>

        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={255}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block">
          Descrição
        </label>

        <textarea
          id="description"
          name="description"
          rows={3}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label htmlFor="priority" className="mb-1 block">
          Prioridade
        </label>

        <select
          id="priority"
          name="priority"
          defaultValue="MEDIUM"
          className="w-full rounded border p-2"
        >
          <option value="LOW">Baixa</option>
          <option value="MEDIUM">Média</option>
          <option value="HIGH">Alta</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isPending ? "Salvando..." : "Criar tarefa"}
      </button>

      {state.message && (
        <p className={state.success ? "text-green-600" : "text-red-600"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
