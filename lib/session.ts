
import "server-only";

import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";

const COOKIE_NAME = "auth_token";

export async function getSessionUserId(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) {
    return null;
  }

  // Retorna o ID do usuário se o JWT for válido.
  // Retorna null se estiver ausente, expirado ou inválido.
  return verifyToken(token);
}
