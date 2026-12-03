// Classes compartilhadas entre os formulários e botões.

export const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

export const inputClass =
  "w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 " +
  "placeholder:text-slate-400 transition-colors " +
  "focus-visible:border-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700/25";

export const primaryButtonClass =
  "inline-flex items-center justify-center rounded-md bg-teal-700 px-4 py-2 text-sm font-medium text-white " +
  "transition-colors hover:bg-teal-800 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export const ghostButtonClass =
  "inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 " +
  "transition-colors hover:bg-slate-100 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export const dangerGhostButtonClass =
  "inline-flex items-center justify-center rounded-md border border-transparent px-3 py-1.5 text-sm font-medium text-rose-700 " +
  "transition-colors hover:bg-rose-50 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50";

export const successTextClass = "text-sm font-medium text-teal-700";
export const errorTextClass = "text-sm font-medium text-rose-700";