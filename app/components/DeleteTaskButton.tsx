
"use client";

import { useActionState, useEffect } from "react";
import { deleteTask, type TaskState } from "@/app/actions/tasks";

const initialState: TaskState = {
  success: false,
  message: "",
};

export default function DeleteTaskButton({
  taskId,
}: {
  taskId: string;
}) {
  const [state, formAction, isPending] = useActionState(
    deleteTask,
    initialState
  );

  return (
    <div className="mt-3">
      <form
        action={(formData) => {
          if (window.confirm("Tem certeza que deseja excluir esta tarefa?")) {
            formAction(formData);
          }
        }}
      >
        <input type="hidden" name="id" value={taskId} />

        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
        >
          {isPending ? "Excluindo..." : "Excluir tarefa"}
        </button>
      </form>

      {state.message && !state.success && (
        <p className="mt-2 text-sm text-red-600">
          {state.message}
        </p>
      )}
    </div>
  );
}
