import { Save } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Input, Textarea } from "../components/common/Input";
import Loader from "../components/common/Loader";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import FormField from "../components/ui/FormField";
import Page from "../components/ui/Page";
import { customerService } from "../services/customerService";

function CustomerProfile() {
  const [form, setForm] = useState(null);
  useEffect(() => {
    customerService.profile().then(setForm);
  }, []);

  if (!form)
    return (
      <Page title="Customer Profile">
        <Loader label="Loading profile..." />
      </Page>
    );

  const change = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    await customerService.updateProfile({
      ...form,
      creditScore: Number(form.creditScore),
    });
    toast.success("Profile updated");
  };

  return (
    <Page eyebrow="Account details" title="Customer Profile">
      <Card className="max-w-3xl p-5 sm:p-6">
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
          <FormField label="Name">
            <Input
              name="customerName"
              onChange={change}
              required
              value={form.customerName || ""}
            />
          </FormField>
          <FormField label="Email">
            <Input
              name="email"
              onChange={change}
              required
              value={form.email || ""}
            />
          </FormField>
          <FormField label="Phone">
            <Input
              name="phoneNumber"
              onChange={change}
              value={form.phoneNumber || ""}
            />
          </FormField>
          <FormField label="Credit Score">
            <Input
              max="900"
              min="300"
              name="creditScore"
              onChange={change}
              type="number"
              value={form.creditScore || 650}
            />
          </FormField>
          <div className="sm:col-span-2">
            <FormField label="Address">
              <Textarea
                name="address"
                onChange={change}
                value={form.address || ""}
              />
            </FormField>
          </div>
          <div className="sm:col-span-2">
            <Button type="submit">
              <Save className="h-4 w-4" /> Save Profile
            </Button>
          </div>
        </form>
      </Card>
    </Page>
  );
}

export default CustomerProfile;
