
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { createToken } from "@/lib/jwt";

export type LoginState = {
  success: boolean;
  message: string;
};

const COOKIE_NAME = "auth_token";

export async function loginUser(
  _prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  try {
    const phone = String(formData.get("phone") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    if (!phone || !password) {
      return {
        success: false,
        message: "Informe o telefone e a senha.",
      };
    }

    // Busca o usuário pelo telefone
    const user = await prisma.users.findUnique({
      where: { phone },
    });

    // Mensagem genérica para não revelar se o telefone existe
    if (!user) {
      return {
        success: false,
        message: "Telefone ou senha inválidos.",
      };
    }

    // Compara a senha com o hash armazenado
    const passwordIsValid = await verifyPassword(
      password,
      user.password
    );

    if (!passwordIsValid) {
      return {
        success: false,
        message: "Telefone ou senha inválidos.",
      };
    }

    // Cria o JWT com o ID do usuário
    const token = await createToken(user.id);

    // Armazena o JWT em cookie
    const cookieStore = await cookies();

    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return {
      success: true,
      message: "Login realizado com sucesso!",
    };
  } catch (error) {
    console.error("Erro no login:", error);

    return {
      success: false,
      message: "Não foi possível realizar o login.",
    };
  }
}

export async function logoutUser(): Promise<void> {
  const cookieStore = await cookies();

  cookieStore.delete("auth_token");
}
