
import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;
  const userId = token ? await verifyToken(token) : null;

  const isAuthenticated = !!userId;

  const isLoginPage = request.nextUrl.pathname === "/login";
  const isRegisterPage = request.nextUrl.pathname === "/cadastro";

  // Usuário não autenticado tentando acessar a página principal
  if (request.nextUrl.pathname === "/" && !isAuthenticated) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Usuário autenticado tentando acessar login ou cadastro
  if (isAuthenticated && (isLoginPage || isRegisterPage)) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/cadastro"],
};
