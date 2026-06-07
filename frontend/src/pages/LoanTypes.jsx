import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Input } from "../components/common/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import EmptyState from "../components/ui/EmptyState";
import Page from "../components/ui/Page";
import { loanTypeService } from "../services/loanTypeService";

function LoanTypes() {
  const [loanTypes, setLoanTypes] = useState([]);
  const [form, setForm] = useState({
    description: "",
    interestRate: "",
    typeName: "",
  });
  const load = () => loanTypeService.list().then(setLoanTypes);
  useEffect(() => {
    load();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    await loanTypeService.create({
      ...form,
      active: true,
      interestRate: Number(form.interestRate),
    });
    toast.success("Loan type saved");
    setForm({ description: "", interestRate: "", typeName: "" });
    load();
  };

  return (
    <Page eyebrow="Catalog" title="Loan Types">
      <Card className="p-4">
        <form
          className="grid gap-3 md:grid-cols-[1fr_180px_1fr_auto]"
          onSubmit={submit}
        >
          <Input
            onChange={(e) => setForm({ ...form, typeName: e.target.value })}
            placeholder="Type name"
            required
            value={form.typeName}
          />
          <Input
            onChange={(e) => setForm({ ...form, interestRate: e.target.value })}
            placeholder="Interest rate"
            required
            step="0.1"
            type="number"
            value={form.interestRate}
          />
          <Input
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description"
            value={form.description}
          />
          <Button type="submit">
            <Plus className="h-4 w-4" /> Add
          </Button>
        </form>
      </Card>
      {loanTypes.length === 0 ? (
        <EmptyState title="No loan types yet" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {loanTypes.map((type) => (
            <Card className="p-5" key={type.loanTypeId}>
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                {type.typeName}
              </h3>
              <p className="mt-2 min-h-10 text-sm text-zinc-500 dark:text-zinc-400">
                {type.description || "No description added."}
              </p>
              <strong className="mt-4 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
                {type.interestRate}% interest
              </strong>
            </Card>
          ))}
        </div>
      )}
    </Page>
  );
}

export default LoanTypes;
