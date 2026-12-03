"use client";

import { useActionState } from "react";
import { deleteTask, type TaskState } from "@/app/actions/tasks";
import { dangerGhostButtonClass, errorTextClass } from "./ui";

const initialState: TaskState = {
  success: false,
  message: "",
};

// Container com `contents`: o botão fica ao lado do "Editar" e a mensagem de
// erro, se houver, ocupa a linha de baixo.
export default function DeleteTaskButton({ taskId }: { taskId: string }) {
  const [state, formAction, isPending] = useActionState(
    deleteTask,
    initialState
  );

  return (
    <div className="contents">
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
          className={dangerGhostButtonClass}
        >
          {isPending ? "Excluindo..." : "Excluir"}
        </button>
      </form>

      {state.message && !state.success && (
        <p role="alert" className={`order-last w-full ${errorTextClass}`}>
          {state.message}
        </p>
      )}
    </div>
  );
}