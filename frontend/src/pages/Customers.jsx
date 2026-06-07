import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Page from "../components/ui/Page";
import Table from "../components/ui/Table";
import { customerService } from "../services/customerService";
import { formatId } from "../utils/formatters";

function Customers() {
  const [customers, setCustomers] = useState([]);
  useEffect(() => {
    customerService.list().then(setCustomers);
  }, []);

  return (
    <Page eyebrow="Directory" title="Customers">
      <Card className="overflow-hidden">
        {customers.length === 0 ? (
          <div className="p-4">
            <EmptyState
              message="Registered customers will appear here."
              title="No customers found"
            />
          </div>
        ) : (
          <Table
            columns={["Customer ID", "Name", "Email", "Phone", "Credit Score"]}
          >
            {customers.map((customer) => (
              <tr
                className="transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                key={customer.customerId}
              >
                <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                  {formatId("C", customer.customerId)}
                </td>
                <td className="px-5 py-4 font-semibold text-zinc-950 dark:text-white">
                  {customer.customerName}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {customer.email}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {customer.phoneNumber || "Not added"}
                </td>
                <td className="px-5 py-4 text-zinc-600 dark:text-zinc-300">
                  {customer.creditScore}
                </td>
              </tr>
            ))}
          </Table>
        )}
      </Card>
    </Page>
  );
}

export default Customers;
