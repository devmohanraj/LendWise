import { Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Input, Select, Textarea } from "../components/common/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import FormField from "../components/ui/FormField";
import Page from "../components/ui/Page";
import { loanService } from "../services/loanService";
import { loanTypeService } from "../services/loanTypeService";

function ApplyLoan() {
  const [loanTypes, setLoanTypes] = useState([]);
  const [form, setForm] = useState({
    loanAmount: "",
    loanTypeId: "",
    purpose: "",
    tenureMonths: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loanTypeService.list().then(setLoanTypes);
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await loanService.apply({
        ...form,
        loanAmount: Number(form.loanAmount),
        loanTypeId: Number(form.loanTypeId),
        tenureMonths: Number(form.tenureMonths),
      });
      toast.success("Loan application submitted");
      setForm({
        loanAmount: "",
        loanTypeId: "",
        purpose: "",
        tenureMonths: "",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Page eyebrow="New request" title="Apply Loan">
      <Card className="max-w-3xl p-5 sm:p-6">
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
          <FormField label="Loan Type">
            <Select
              onChange={(e) => setForm({ ...form, loanTypeId: e.target.value })}
              required
              value={form.loanTypeId}
            >
              <option value="">Select type</option>
              {loanTypes.map((type) => (
                <option key={type.loanTypeId} value={type.loanTypeId}>
                  {type.typeName} - {type.interestRate}%
                </option>
              ))}
            </Select>
          </FormField>
          <FormField label="Amount">
            <Input
              min="1000"
              onChange={(e) => setForm({ ...form, loanAmount: e.target.value })}
              required
              type="number"
              value={form.loanAmount}
            />
          </FormField>
          <FormField label="Tenure Months">
            <Input
              min="1"
              onChange={(e) =>
                setForm({ ...form, tenureMonths: e.target.value })
              }
              required
              type="number"
              value={form.tenureMonths}
            />
          </FormField>
          <FormField label="Purpose">
            <Textarea
              onChange={(e) => setForm({ ...form, purpose: e.target.value })}
              value={form.purpose}
            />
          </FormField>
          <div className="sm:col-span-2">
            <Button isLoading={isSubmitting} type="submit">
              <Send className="h-4 w-4" /> Submit Application
            </Button>
          </div>
        </form>
      </Card>
    </Page>
  );
}

export default ApplyLoan;
