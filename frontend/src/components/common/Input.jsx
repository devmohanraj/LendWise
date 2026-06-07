import { ChevronDown } from "lucide-react";

const baseClassName =
  "w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 shadow-sm outline-none transition focus:border-zinc-400 focus:ring-4 focus:ring-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:placeholder:text-zinc-500 dark:focus:ring-zinc-800";

function Input({ className = "", leadingIcon: LeadingIcon, ...props }) {
  return (
    <div className="relative">
      {LeadingIcon && (
        <LeadingIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      )}
      <input
        className={`${baseClassName} ${LeadingIcon ? "pl-10" : ""} ${className}`}
        {...props}
      />
    </div>
  );
}

function Select({ className = "", children, ...props }) {
  return (
    <div className="relative">
      <select
        className={`${baseClassName} appearance-none pr-10 ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
    </div>
  );
}

function Textarea({ className = "", ...props }) {
  return (
    <textarea
      className={`${baseClassName} min-h-28 resize-y py-2.5 ${className}`}
      {...props}
    />
  );
}

export { Input, Select, Textarea };
