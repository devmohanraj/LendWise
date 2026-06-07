import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Input, Textarea } from "../components/common/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import FormField from "../components/ui/FormField";
import { useAuth } from "../context/AuthContext";
import logoDark from "../assets/lendwise-logo-dark.svg";
import logoLight from "../assets/lendwise-logo-light.svg";

function Register() {
  const [form, setForm] = useState({
    address: "",
    creditScore: 650,
    email: "",
    name: "",
    password: "",
    phoneNumber: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const change = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await register({ ...form, creditScore: Number(form.creditScore) });
      toast.success("Account created");
      navigate("/customer");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/20" />
      </div>
      <div className="relative mx-auto grid w-full max-w-3xl gap-6">
        <div className="text-center">
          <img
            alt="LendWise logo"
            className="mx-auto mb-4 h-12 w-12 dark:hidden"
            src={logoLight}
          />
          <img
            alt="LendWise logo"
            className="mx-auto mb-4 hidden h-12 w-12 dark:block"
            src={logoDark}
          />
          <h1 className="font-display text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">
            Create customer account
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Start with the details your loan profile needs.
          </p>
        </div>
        <Card className="p-5 sm:p-6">
          <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
            <FormField label="Name">
              <Input name="name" onChange={change} required value={form.name} />
            </FormField>
            <FormField label="Email">
              <Input
                name="email"
                onChange={change}
                required
                type="email"
                value={form.email}
              />
            </FormField>
            <FormField label="Password">
              <Input
                name="password"
                onChange={change}
                required
                type="password"
                value={form.password}
              />
            </FormField>
            <FormField label="Phone">
              <Input
                name="phoneNumber"
                onChange={change}
                value={form.phoneNumber}
              />
            </FormField>
            <FormField helper="Range: 300 to 900" label="Credit Score">
              <Input
                max="900"
                min="300"
                name="creditScore"
                onChange={change}
                type="number"
                value={form.creditScore}
              />
            </FormField>
            <FormField label="Address">
              <Textarea name="address" onChange={change} value={form.address} />
            </FormField>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Already registered?{" "}
                <Link
                  className="font-semibold text-zinc-950 underline-offset-4 hover:underline dark:text-white"
                  to="/login"
                >
                  Login
                </Link>
              </p>
              <Button isLoading={isSubmitting} type="submit">
                Register
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </main>
  );
}

export default Register;
