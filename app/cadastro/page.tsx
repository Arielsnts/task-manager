"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { registerUser, type RegisterState } from "./actions";
import AuthCard from "@/app/components/AuthCard";
import {
  errorTextClass,
  inputClass,
  labelClass,
  primaryButtonClass,
  successTextClass,
} from "@/app/components/ui";

const initialState: RegisterState = {
  success: false,
  message: "",
};

export default function CadastroPage() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState(
    registerUser,
    initialState
  );

  // Cadastro bem-sucedido: vai para a página principal.
  useEffect(() => {
    if (state.success) {
      router.replace("/");
    }
  }, [state.success, router]);

  return (
    <AuthCard
      title="Criar conta"
      description="Cadastre-se para organizar suas tarefas."
      footerText="Já tem conta?"
      footerLinkLabel="Entrar"
      footerHref="/login"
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
            autoComplete="new-password"
            required
            minLength={8}
            aria-describedby="password-hint"
            className={inputClass}
          />
          <p id="password-hint" className="mt-1.5 text-xs text-slate-500">
            Use pelo menos 8 caracteres.
          </p>
        </div>

        <button
          type="submit"
          disabled={isPending || state.success}
          className={`w-full ${primaryButtonClass}`}
        >
          {isPending || state.success ? "Cadastrando..." : "Cadastrar"}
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