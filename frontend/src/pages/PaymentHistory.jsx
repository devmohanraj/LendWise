import { useEffect, useMemo, useState } from "react";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Page from "../components/ui/Page";
import Table from "../components/ui/Table";
import { useAuth } from "../context/AuthContext";
import { paymentService } from "../services/paymentService";
import { currency, formatId } from "../utils/formatters";

function PaymentHistory({ mine = false }) {
  const { user } = useAuth();
  const isAdmin = useMemo(() => user?.role === "ADMIN", [user]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    if (mine) {
      paymentService.mine().then(setPayments);
      return;
    }
    if (isAdmin) {
      paymentService.list().then(setPayments);
    }
  }, [mine, isAdmin]);

  return (
    <Page eyebrow="Transactions" title="Payment History">
      {!mine && (
        <Card className="p-4">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {isAdmin
              ? "All recorded payments across loans."
              : "Open a loan detail page to view or record payments for that loan."}
          </p>
        </Card>
      )}
      <Card className="overflow-hidden">
        {payments.length === 0 ? (
          <div className="p-4">
            <EmptyState
              message="Payment records will appear after EMI payments are recorded."
              title="No payments yet"
            />
          </div>
        ) : (
          <Table
            columns={["Payment ID", "Customer ID", "Loan ID", "Amount", "Date"]}
          >
            {payments.map((payment) => (
              <tr
                className="transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                key={payment.paymentId}
              >
                <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                  {formatId("P", payment.paymentId)}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {formatId("C", payment.customerId)}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {formatId("L", payment.loanId)}
                </td>
                <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                  {currency(payment.amount)}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {payment.paymentDate}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </Page>
  );
}

export default PaymentHistory;
