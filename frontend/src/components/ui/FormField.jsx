function FormField({ children, label, helper }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-200">
      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
        {label}
      </span>
      {children}
      {helper && (
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          {helper}
        </span>
      )}
    </label>
  );
}

export default FormField;
