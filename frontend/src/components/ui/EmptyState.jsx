import { Inbox } from "lucide-react";

function EmptyState({
  title = "No records found",
  message = "New activity will appear here.",
}) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-200 bg-white/70 p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-200">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="text-sm font-semibold text-zinc-950 dark:text-white">
        {title}
      </h3>
      <p className="mt-1 max-w-sm text-sm text-zinc-500 dark:text-zinc-400">
        {message}
      </p>
    </div>
  );
}

export default EmptyState;
