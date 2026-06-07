import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Input, Select } from "../components/common/Input";
import StatusBadge from "../components/common/StatusBadge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Page from "../components/ui/Page";
import Table from "../components/ui/Table";
import { loanService } from "../services/loanService";
import { currency, formatId } from "../utils/formatters";

function LoanList({ mine = false }) {
  const [loans, setLoans] = useState([]);
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const load = mine
      ? loanService.mine()
      : loanService
          .list({ page, search, size: 8, status })
          .then((data) => data.content || []);
    load.then(setLoans).finally(() => setIsLoading(false));
  }, [mine, status, search, page]);

  return (
    <Page
      eyebrow={mine ? "Customer workspace" : "Loan operations"}
      title={mine ? "My Loans" : "Loan List"}
    >
      {!mine && (
        <Card className="p-4">
          <div className="grid gap-3 md:grid-cols-[1fr_220px]">
            <div className="relative">
              <Input
                leadingIcon={Search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer"
                value={search}
              />
            </div>
            <Select onChange={(e) => setStatus(e.target.value)} value={status}>
              <option value="">All Status</option>
              <option>PENDING</option>
              <option>APPROVED</option>
              <option>REJECTED</option>
              <option>CLOSED</option>
            </Select>
          </div>
        </Card>
      )}
      <Card className="overflow-hidden">
        {isLoading ? (
          <div className="p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
            Loading loans...
          </div>
        ) : loans.length === 0 ? (
          <div className="p-4">
            <EmptyState
              message="Try adjusting filters or submit a new application."
              title="No loans found"
            />
          </div>
        ) : (
          <Table
            columns={[
              "ID",
              "Customer",
              "Type",
              "Amount",
              "EMI",
              "Status",
              mine ? "Details" : "Action",
            ]}
          >
            {loans.map((loan) => (
              <tr
                className="transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                key={loan.loanId}
              >
                <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                  {formatId("L", loan.loanId)}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {loan.customerName || "Self"}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {loan.loanType}
                </td>
                <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                  {currency(loan.loanAmount)}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {currency(loan.emiAmount)}
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={loan.status} />
                </td>
                <td className="px-5 py-4">
                  <Link
                    className="text-sm font-semibold text-zinc-950 underline-offset-4 hover:underline dark:text-white"
                    to={`${loan.loanId}`}
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
      {!mine && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Page {page + 1}
          </span>
          <div className="flex gap-2">
            <Button
              disabled={page === 0}
              onClick={() => setPage(Math.max(0, page - 1))}
              variant="secondary"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </Button>
            <Button onClick={() => setPage(page + 1)} variant="secondary">
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </Page>
  );
}

export default LoanList;
