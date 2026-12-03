import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSessionUserId } from "@/lib/session";
import { getTasks } from "@/app/actions/tasks";
import { logoutUser } from "./login/actions";

import TaskForm from "@/app/components/TaskForm";
import EditTaskForm from "@/app/components/EditTaskForm";
import DeleteTaskButton from "@/app/components/DeleteTaskButton";
import { ghostButtonClass } from "@/app/components/ui";

type TaskItem = Awaited<ReturnType<typeof getTasks>>[number];

const SECTIONS = [
  {
    status: "PENDING",
    title: "Pendentes",
    empty: "Nenhuma tarefa pendente.",
    dot: "bg-amber-500",
  },
  {
    status: "IN_PROGRESS",
    title: "Em andamento",
    empty: "Nenhuma tarefa em andamento.",
    dot: "bg-sky-500",
  },
  {
    status: "COMPLETED",
    title: "Concluídas",
    empty: "Nenhuma tarefa concluída.",
    dot: "bg-teal-600",
  },
] as const;

const PRIORITY: Record<string, { label: string; className: string }> = {
  LOW: {
    label: "Prioridade baixa",
    className: "bg-slate-100 text-slate-600 ring-slate-200",
  },
  MEDIUM: {
    label: "Prioridade média",
    className: "bg-amber-50 text-amber-800 ring-amber-200",
  },
  HIGH: {
    label: "Prioridade alta",
    className: "bg-rose-50 text-rose-700 ring-rose-200",
  },
};

function TaskCard({ task }: { task: TaskItem }) {
  const priority = PRIORITY[task.priority] ?? {
    label: task.priority,
    className: "bg-slate-100 text-slate-600 ring-slate-200",
  };
  const isCompleted = task.status === "COMPLETED";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <h3
          className={`font-semibold leading-snug ${
            isCompleted ? "text-slate-500 line-through" : "text-slate-900"
          }`}
        >
          {task.title}
        </h3>

        <span
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${priority.className}`}
        >
          {priority.label}
        </span>
      </div>

      {task.description && (
        <p
          className={`mt-2 max-w-prose text-sm leading-relaxed ${
            isCompleted ? "text-slate-400" : "text-slate-600"
          }`}
        >
          {task.description}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <EditTaskForm task={task} />
        <DeleteTaskButton taskId={task.id} />
      </div>
    </article>
  );
}

async function TasksContent() {
  const userId = await getSessionUserId();

  if (!userId) {
    redirect("/login");
  }

  const tasks = await getTasks();

  return (
    <>
      {/* 1. Formulário de nova tarefa */}
      <section aria-label="Nova tarefa">
        <TaskForm />
      </section>

      {/* 2. Minhas tarefas, agrupadas por status */}
      <section aria-labelledby="my-tasks-title" className="space-y-8">
        <h1
          id="my-tasks-title"
          className="text-2xl font-bold tracking-tight text-slate-900"
        >
          Minhas tarefas
        </h1>

        {SECTIONS.map(({ status, title, empty, dot }) => {
          const sectionTasks = tasks.filter((task) => task.status === status);

          return (
            <section
              key={status}
              aria-labelledby={`section-${status}`}
              className="space-y-3"
            >
              <h2
                id={`section-${status}`}
                className="flex items-center gap-2 text-base font-semibold text-slate-800"
              >
                <span
                  aria-hidden="true"
                  className={`size-2.5 rounded-full ${dot}`}
                />
                {title}
                <span className="text-sm font-normal text-slate-500">
                  {sectionTasks.length}
                </span>
              </h2>

              {sectionTasks.length === 0 ? (
                <p className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-center text-sm text-slate-500">
                  {empty}
                </p>
              ) : (
                <div className="space-y-3">
                  {sectionTasks.map((task) => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </section>

      {/* 3. Botão de sair */}
      <footer className="border-t border-slate-200 pt-6">
        <form action={logoutUser}>
          <button type="submit" className={ghostButtonClass}>
            Sair da conta
          </button>
        </form>
      </footer>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-8 sm:px-8 sm:py-12">
        <Suspense
          fallback={<p className="text-slate-500">Carregando suas tarefas...</p>}
        >
          <TasksContent />
        </Suspense>
      </div>
    </main>
  );
}