
"use server";

import prisma from "@/lib/prisma";
import { hashPassword } from "@/lib/password";

export type RegisterState = {
  success: boolean;
  message: string;
};

export async function registerUser(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  try {
    const phone = String(formData.get("phone") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    // Validação básica
    if (!phone || !password) {
      return {
        success: false,
        message: "Preencha todos os campos.",
      };
    }

    if (phone.length > 20) {
      return {
        success: false,
        message: "O telefone deve ter no máximo 20 caracteres.",
      };
    }

    if (password.length < 8) {
      return {
        success: false,
        message: "A senha deve ter pelo menos 8 caracteres.",
      };
    }

    // Verifica se o telefone já está cadastrado
    const existingUser = await prisma.users.findUnique({
      where: { phone },
    });

    if (existingUser) {
      return {
        success: false,
        message: "Este telefone já está cadastrado.",
      };
    }

    // Gera o hash da senha
    const hashedPassword = await hashPassword(password);

    // Cria o usuário
    await prisma.users.create({
      data: {
        phone,
        password: hashedPassword,
      },
    });

    return {
      success: true,
      message: "Usuário cadastrado com sucesso!",
    };
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);

    return {
      success: false,
      message: "Não foi possível realizar o cadastro.",
    };
  }
}
