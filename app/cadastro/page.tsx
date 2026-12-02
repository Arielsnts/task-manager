
"use client";

import { useActionState } from "react";
import {
  registerUser,
  type RegisterState,
} from "./actions";

const initialState: RegisterState = {
  success: false,
  message: "",
};

export default function CadastroPage() {
  const [state, formAction, isPending] = useActionState(
    registerUser,
    initialState
  );

  return (
    <main className="mx-auto max-w-md p-8">
      <h1 className="mb-6 text-2xl font-bold">
        Criar conta
      </h1>

      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="phone" className="mb-1 block">
            Telefone
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            className="w-full rounded border p-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block">
            Senha
          </label>

          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={8}
            className="w-full rounded border p-2"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded bg-blue-600 p-2 text-white disabled:opacity-50"
        >
          {isPending ? "Cadastrando..." : "Cadastrar"}
        </button>
      </form>

      {state.message && (
        <p
          className={`mt-4 ${
            state.success ? "text-green-600" : "text-red-600"
          }`}
        >
          {state.message}
        </p>
      )}
    </main>
  );
}
