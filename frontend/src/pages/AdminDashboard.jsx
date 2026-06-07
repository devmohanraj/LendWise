import {
  BadgeCheck,
  Clock3,
  CreditCard,
  Files,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import Loader from "../components/common/Loader";
import StatCard from "../components/common/StatCard";
import Card from "../components/ui/Card";
import Page from "../components/ui/Page";
import { dashboardService } from "../services/dashboardService";
import { currency } from "../utils/formatters";

function AdminDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => {
    dashboardService.admin().then(setData);
  }, []);

  if (!data)
    return (
      <Page title="Admin Dashboard">
        <Loader label="Loading dashboard..." />
      </Page>
    );

  const approvalWidth = `${Math.min(data.approvedLoans * 12, 100)}%`;

  return (
    <Page eyebrow="Operations overview" title="Admin Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard
          icon={UsersRound}
          label="Customers"
          value={data.totalCustomers}
        />
        <StatCard icon={Files} label="Loans" value={data.totalLoans} />
        <StatCard
          icon={BadgeCheck}
          label="Approved"
          value={data.approvedLoans}
        />
        <StatCard icon={Clock3} label="Pending" value={data.pendingLoans} />
        <StatCard
          icon={CreditCard}
          label="Payments Collected"
          value={currency(data.totalPaymentsCollected)}
        />
      </div>
      <Card className="grid gap-5 p-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Approved loan activity
            </h2>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              A quick signal for review throughput.
            </p>
          </div>
          <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400">
            {data.approvedLoans} approved
          </span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-700 transition-all duration-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300"
            style={{ width: approvalWidth }}
          />
        </div>
      </Card>
    </Page>
  );
}

export default AdminDashboard;
