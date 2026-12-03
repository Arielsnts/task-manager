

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


export async function updateTask(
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

    const id = String(formData.get("id") ?? "");
    const title = String(formData.get("title") ?? "").trim();
    const description = String(
      formData.get("description") ?? ""
    ).trim();

    const priority = String(formData.get("priority") ?? "");
    const status = String(formData.get("status") ?? "");

    if (!id || !title) {
      return {
        success: false,
        message: "Preencha os campos obrigatórios.",
      };
    }

    if (title.length > 255 || description.length > 10000) {
      return {
        success: false,
        message: "Um dos campos ultrapassou o limite permitido.",
      };
    }

    const validPriorities = ["LOW", "MEDIUM", "HIGH"];
    const validStatuses = ["PENDING", "IN_PROGRESS", "COMPLETED"];

    if (
      !validPriorities.includes(priority) ||
      !validStatuses.includes(status)
    ) {
      return {
        success: false,
        message: "Status ou prioridade inválidos.",
      };
    }

    const result = await prisma.tasks.updateMany({
      where: {
        id,
        user_id: userId,
      },
      data: {
        title,
        description: description || null,
        priority,
        status,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Tarefa não encontrada.",
      };
    }

    revalidatePath("/");

    return {
      success: true,
      message: "Tarefa atualizada com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao atualizar tarefa:", error);

    return {
      success: false,
      message: "Não foi possível atualizar a tarefa.",
    };
  }
}


export async function deleteTask(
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

    const id = String(formData.get("id") ?? "");

    if (!id) {
      return {
        success: false,
        message: "ID da tarefa não informado.",
      };
    }

    const result = await prisma.tasks.deleteMany({
      where: {
        id,
        user_id: userId,
      },
    });

    if (result.count === 0) {
      return {
        success: false,
        message: "Tarefa não encontrada.",
      };
    }

    revalidatePath("/");

    return {
      success: true,
      message: "Tarefa excluída com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao excluir tarefa:", error);

    return {
      success: false,
      message: "Não foi possível excluir a tarefa.",
    };
  }
}
