import Card from "../ui/Card";

function StatCard({ label, value, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {label}
          </span>
          <strong className="mt-2 block font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            {value}
          </strong>
        </div>
        {Icon && (
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </Card>
  );
}

export default StatCard;
