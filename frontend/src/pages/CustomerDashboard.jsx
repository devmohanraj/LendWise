import { CalendarClock, Landmark, WalletCards } from "lucide-react";
import { useEffect, useState } from "react";
import Loader from "../components/common/Loader";
import StatCard from "../components/common/StatCard";
import Card from "../components/ui/Card";
import Page from "../components/ui/Page";
import { dashboardService } from "../services/dashboardService";
import { currency } from "../utils/formatters";

function CustomerDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => {
    dashboardService.customer().then(setData);
  }, []);

  if (!data)
    return (
      <Page title="Customer Dashboard">
        <Loader label="Loading dashboard..." />
      </Page>
    );

  return (
    <Page eyebrow="Loan snapshot" title="Customer Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          icon={Landmark}
          label="Active Loans"
          value={data.activeLoans}
        />
        <StatCard
          icon={CalendarClock}
          label="Upcoming EMI"
          value={currency(data.upcomingEmi)}
        />
        <StatCard
          icon={WalletCards}
          label="Remaining Balance"
          value={currency(data.remainingBalance)}
        />
      </div>
      <Card className="grid gap-5 p-5">
        <div>
          <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
            Active loan snapshot
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Your current borrowing footprint at a glance.
          </p>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-zinc-950 via-zinc-800 to-zinc-700 transition-all duration-700 dark:from-white dark:via-zinc-200 dark:to-zinc-300"
            style={{ width: `${Math.min(data.activeLoans * 30, 100)}%` }}
          />
        </div>
      </Card>
    </Page>
  );
}

export default CustomerDashboard;
