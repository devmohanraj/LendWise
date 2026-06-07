import StatusBadge from "../common/StatusBadge";
import Card from "../ui/Card";

function LoanSummaryCard({ loan }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
            {loan.loanType}
          </h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Loan amount
          </p>
          <p className="mt-2 text-xl font-semibold text-zinc-950 dark:text-white">
            ₹{loan.loanAmount}
          </p>
        </div>
        <StatusBadge status={loan.status} />
      </div>
    </Card>
  );
}

export default LoanSummaryCard;
