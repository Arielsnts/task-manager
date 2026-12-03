import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUserId } from "@/lib/session";
import { getTasks } from "@/app/actions/tasks";
import { logoutUser } from "./login/actions";

import TaskForm from "@/app/components/TaskForm";
import EditTaskForm from "@/app/components/EditTaskForm";
import DeleteTaskButton from "@/app/components/DeleteTaskButton";

async function TasksContent() {
  const userId = await getSessionUserId();

  if (!userId) {
    redirect("/login");
  }

  const tasks = await getTasks();

  return (
    <>
      <TaskForm />

      <h1 className="mb-6 text-2xl font-bold">
        Minhas tarefas
      </h1>

      {tasks.length === 0 ? (
        <p>Você ainda não possui tarefas.</p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <article key={task.id} className="rounded border p-4">
              <h2 className="font-semibold">{task.title}</h2>

              {task.description && (
                <p className="mt-2 text-gray-600">
                  {task.description}
                </p>
              )}

              <p className="mt-2 text-sm">
                Status: {task.status}
              </p>

              <p className="text-sm">
                Prioridade: {task.priority}
              </p>

              <EditTaskForm task={task} />
              <DeleteTaskButton taskId={task.id} />
            </article>
          ))}
        </div>
      )}
      <div className="border-t pt-6">
        <form action={logoutUser}>
          <button
            type="submit"
            className="rounded bg-red-600 px-5 py-2 text-white hover:bg-red-700"
          >
            Sair da conta
          </button>
        </form>
      </div>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-8">
      <Suspense fallback={<p>Carregando suas tarefas...</p>}>
        <TasksContent />
      </Suspense>
    </main>
  );
}