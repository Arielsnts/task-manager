"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginUser, type LoginState } from "./actions";
import AuthCard from "@/app/components/AuthCard";
import {
  errorTextClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  successTextClass,
} from "@/app/components/ui";

const initialState: LoginState = {
  success: false,
  message: "",
};

export default function LoginPage() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    loginUser,
    initialState
  );

  // Login bem-sucedido: vai para a página principal.
  useEffect(() => {
    if (state.success) {
      router.replace("/");
    }
  }, [state.success, router]);

  return (
    <AuthCard
      title="Entrar"
      description="Acesse sua conta para ver suas tarefas."
      footerText="Ainda não tem conta?"
      footerLinkLabel="Criar conta"
      footerHref="/cadastro"
    >
      <form action={formAction} className="space-y-5">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Telefone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={20}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>
            Senha
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={isPending || state.success}
          className={`w-full ${primaryButtonClass}`}
        >
          {isPending || state.success ? "Entrando..." : "Entrar"}
        </button>

        {state.message && (
          <p
            role={state.success ? "status" : "alert"}
            className={state.success ? successTextClass : errorTextClass}
          >
            {state.message}
          </p>
        )}
      </form>
    </AuthCard>
  );
}