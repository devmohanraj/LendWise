import { Search, UserRoundPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { Input } from "../components/common/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import FormField from "../components/ui/FormField";
import Page from "../components/ui/Page";
import { guarantorService } from "../services/guarantorService";

function GuarantorDetails() {
  const [loanId, setLoanId] = useState("");
  const [guarantors, setGuarantors] = useState([]);
  const [form, setForm] = useState({
    email: "",
    guarantorName: "",
    loanId: "",
    phoneNumber: "",
  });

  const search = async () =>
    setGuarantors(await guarantorService.byLoan(loanId));
  const submit = async (event) => {
    event.preventDefault();
    await guarantorService.create({ ...form, loanId: Number(form.loanId) });
    toast.success("Guarantor added");
    setForm({ email: "", guarantorName: "", loanId: "", phoneNumber: "" });
  };

  return (
    <Page eyebrow="Support details" title="Guarantor Details">
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Card className="p-5 sm:p-6">
          <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
            <FormField label="Loan ID">
              <Input
                onChange={(e) => setForm({ ...form, loanId: e.target.value })}
                required
                value={form.loanId}
              />
            </FormField>
            <FormField label="Name">
              <Input
                onChange={(e) =>
                  setForm({ ...form, guarantorName: e.target.value })
                }
                required
                value={form.guarantorName}
              />
            </FormField>
            <FormField label="Email">
              <Input
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                type="email"
                value={form.email}
              />
            </FormField>
            <FormField label="Phone">
              <Input
                onChange={(e) =>
                  setForm({ ...form, phoneNumber: e.target.value })
                }
                value={form.phoneNumber}
              />
            </FormField>
            <div className="sm:col-span-2">
              <Button type="submit">
                <UserRoundPlus className="h-4 w-4" /> Add Guarantor
              </Button>
            </div>
          </form>
        </Card>
        <Card className="p-5">
          <div className="grid gap-3">
            <h2 className="text-lg font-bold text-zinc-950 dark:text-white">
              Find by loan
            </h2>
            <Input
              onChange={(e) => setLoanId(e.target.value)}
              placeholder="Loan ID"
              value={loanId}
            />
            <Button onClick={search} variant="secondary">
              <Search className="h-4 w-4" /> View Guarantors
            </Button>
          </div>
        </Card>
      </div>
      {guarantors.length === 0 ? (
        <EmptyState
          message="Search by loan ID to review guarantors."
          title="No guarantors selected"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {guarantors.map((guarantor) => (
            <Card className="p-5" key={guarantor.guarantorId}>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                {guarantor.guarantorName}
              </h3>
              <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                {guarantor.email || "No email added"}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {guarantor.phoneNumber || "No phone added"}
              </p>
            </Card>
          ))}
        </div>
      )}
    </Page>
  );
}

export default GuarantorDetails;
