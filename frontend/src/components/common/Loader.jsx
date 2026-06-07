import React from "react";

import { Loader2 } from "lucide-react";

function Loader({ label = "Loading..." }) {
  return (
    <div className="grid min-h-48 place-items-center rounded-2xl border border-zinc-200 bg-white/80 p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/70">
      <div className="inline-flex items-center gap-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
        <Loader2 className="h-5 w-5 animate-spin" />
        {label}
      </div>
    </div>
  );
}

export default Loader;
