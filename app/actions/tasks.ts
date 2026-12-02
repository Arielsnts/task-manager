

"use server";

import prisma from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { revalidatePath } from "next/cache";

export type TaskState = {
  success: boolean;
  message: string;
};

export async function createTask(
  _prevState: TaskState,
  formData: FormData
): Promise<TaskState> {
  try {
    const userId = await getSessionUserId();

    if (!userId) {
      return {
        success: false,
        message: "Você precisa estar autenticado.",
      };
    }

    const title = String(formData.get("title") ?? "").trim();
    const description = String(
      formData.get("description") ?? ""
    ).trim();

    const priority = String(
      formData.get("priority") ?? "MEDIUM"
    );

    if (!title) {
      return {
        success: false,
        message: "O título é obrigatório.",
      };
    }

    if (title.length > 255) {
      return {
        success: false,
        message: "O título deve ter no máximo 255 caracteres.",
      };
    }

    if (description.length > 10000) {
      return {
        success: false,
        message: "A descrição é muito longa.",
      };
    }

    const validPriorities = ["LOW", "MEDIUM", "HIGH"];

    if (!validPriorities.includes(priority)) {
      return {
        success: false,
        message: "Prioridade inválida.",
      };
    }

    await prisma.tasks.create({
      data: {
        title,
        description: description || null,
        priority,
        user_id: userId,
      },
    });

    revalidatePath("/");

    return {
      success: true,
      message: "Tarefa criada com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao criar tarefa:", error);

    return {
      success: false,
      message: "Não foi possível criar a tarefa.",
    };
  }
}

export async function getTasks() {
  const userId = await getSessionUserId();

  if (!userId) {
    throw new Error("Não autenticado.");
  }

  const tasks = await prisma.tasks.findMany({
    where: {
      user_id: userId,
    },
    orderBy: {
      created_at: "desc",
    },
  });

  return tasks;
}
