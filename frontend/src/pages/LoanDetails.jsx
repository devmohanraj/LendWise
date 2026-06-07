import { Check, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Input } from "../components/common/Input";
import Loader from "../components/common/Loader";
import StatusBadge from "../components/common/StatusBadge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Page from "../components/ui/Page";
import Table from "../components/ui/Table";
import { useAuth } from "../context/AuthContext";
import { loanService } from "../services/loanService";
import { paymentService } from "../services/paymentService";
import { currency, formatId } from "../utils/formatters";

function LoanDetails() {
  const { loanId } = useParams();
  const { user } = useAuth();
  const isAdmin = useMemo(() => user?.role === "ADMIN", [user]);
  const [loan, setLoan] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [amount, setAmount] = useState("");

  const load = useCallback(() => {
    loanService.get(loanId).then(setLoan);
    loanService.schedule(loanId).then(setSchedule);
  }, [loanId]);

  useEffect(() => {
    load();
  }, [load]);

  const decide = async (status) => {
    await loanService.decide(loanId, status);
    toast.success(`Loan ${status.toLowerCase()}`);
    load();
  };

  const pay = async (event) => {
    event.preventDefault();
    await paymentService.record({
      amount: Number(amount),
      loanId: Number(loanId),
    });
    toast.success("Payment recorded");
    setAmount("");
    load();
  };

  if (!loan)
    return (
      <Page title={`Loan ${formatId("L", loanId)}`}>
        <Loader label="Loading loan..." />
      </Page>
    );

  const details = [
    ["Customer", loan.customer?.customerName],
    ["Amount", currency(loan.loanAmount)],
    ["Rate", `${loan.interestRate}%`],
    ["Tenure", `${loan.tenureMonths} months`],
    ["Balance", currency(loan.remainingBalance)],
  ];

  return (
    <Page eyebrow="Loan record" title={`Loan ${formatId("L", loan.loanId)}`}>
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-zinc-950 dark:text-white">
                {loan.loanType?.typeName}
              </h2>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Application and repayment summary
              </p>
            </div>
            <StatusBadge status={loan.status} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div
                className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800"
                key={label}
              >
                <p className="text-xs font-bold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                  {label}
                </p>
                <p className="mt-1 font-semibold text-zinc-950 dark:text-white">
                  {value || "Not available"}
                </p>
              </div>
            ))}
          </div>
          {isAdmin && loan.status === "PENDING" && (
            <div className="mt-5 flex flex-wrap gap-2">
              <Button onClick={() => decide("APPROVED")}>
                <Check className="h-4 w-4" /> Approve
              </Button>
              <Button onClick={() => decide("REJECTED")} variant="danger">
                <X className="h-4 w-4" /> Reject
              </Button>
            </div>
          )}
        </Card>
        {isAdmin && (
          <Card className="p-5">
            <form className="grid gap-4" onSubmit={pay}>
              <div>
                <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
                  Record EMI Payment
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Available after approval.
                </p>
              </div>
              <Input
                min="1"
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount"
                required
                type="number"
                value={amount}
              />
              <Button disabled={loan.status !== "APPROVED"} type="submit">
                Record Payment
              </Button>
            </form>
          </Card>
        )}
      </div>
      <Card className="overflow-hidden">
        <div className="border-b border-zinc-200 p-5 dark:border-zinc-800">
          <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
            EMI Schedule
          </h2>
        </div>
        <Table
          columns={[
            "EMI ID",
            "Due Date",
            "EMI",
            "Principal",
            "Interest",
            "Status",
          ]}
        >
          {schedule.map((row) => (
            <tr
              className="transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              key={row.emiNumber}
            >
              <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                {formatId("E", row.emiNumber)}
              </td>
              <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                {row.dueDate}
              </td>
              <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                {currency(row.emiAmount)}
              </td>
              <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                {currency(row.principalAmount)}
              </td>
              <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                {currency(row.interestAmount)}
              </td>
              <td className="px-5 py-4">
                <StatusBadge status={row.status} />
              </td>
            </tr>
          ))}
        </Table>
      </Card>
    </Page>
  );
}

export default LoanDetails;
