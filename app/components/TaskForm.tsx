"use client";

import { useActionState } from "react";
import { createTask, type TaskState } from "@/app/actions/tasks";
import {
  errorTextClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  successTextClass,
} from "./ui";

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
    <form
      action={formAction}
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 className="text-lg font-semibold text-slate-900">Nova tarefa</h2>

      <div>
        <label htmlFor="title" className={labelClass}>
          Título
        </label>
        <input
          id="title"
          name="title"
          type="text"
          required
          maxLength={255}
          placeholder="O que precisa ser feito?"
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Descrição
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Detalhes opcionais"
          className={inputClass}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="sm:w-48">
          <label htmlFor="priority" className={labelClass}>
            Prioridade
          </label>
          <select
            id="priority"
            name="priority"
            defaultValue="MEDIUM"
            className={inputClass}
          >
            <option value="LOW">Baixa</option>
            <option value="MEDIUM">Média</option>
            <option value="HIGH">Alta</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className={primaryButtonClass}
        >
          {isPending ? "Salvando..." : "Criar tarefa"}
        </button>
      </div>

      {state.message && (
        <p
          role="status"
          className={state.success ? successTextClass : errorTextClass}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}