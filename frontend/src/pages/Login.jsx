import { motion as Motion } from "framer-motion";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Input } from "../components/common/Input";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import FormField from "../components/ui/FormField";
import { useAuth } from "../context/AuthContext";
import logoDark from "../assets/lendwise-logo-dark.svg";
import logoLight from "../assets/lendwise-logo-light.svg";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const user = await login(form);
      toast.success("Welcome back");
      navigate(user.role === "ADMIN" ? "/admin" : "/customer");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative grid min-h-screen place-items-center bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/20" />
        <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-400/10" />
      </div>
      <div className="grid w-full max-w-md overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-soft dark:border-zinc-800 dark:bg-zinc-900 lg:max-w-5xl lg:grid-cols-[1fr_0.85fr]">
        <section className="hidden min-h-[620px] flex-col justify-between bg-zinc-950 p-10 text-white lg:flex">
          <div className="flex items-center gap-3">
            <img alt="LendWise logo" className="h-11 w-11" src={logoDark} />
            <div>
              <p className="font-bold">LendWise</p>
              <p className="text-sm text-zinc-400">Loan workspace</p>
            </div>
          </div>
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-zinc-400">
              Modern lending
            </p>
            <h1 className="font-display max-w-md text-4xl font-semibold tracking-tight">
              Simple operations for personal loan teams and customers.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-zinc-300">
              Review applications, track repayments, and manage profiles in one
              clean dashboard.
            </p>
          </Motion.div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            {["Secure auth", "Fast approvals", "Clear EMI view"].map((item) => (
              <div
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-zinc-300"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </section>
        <section className="grid place-items-center p-5 sm:p-8 lg:p-10">
          <Card className="w-full max-w-md border-0 p-9 shadow-none dark:bg-transparent">
            <form className="grid gap-5" onSubmit={submit}>
              <div>
                <div className="mb-5 lg:hidden">
                  <img
                    alt="LendWise logo"
                    className="h-12 w-12 dark:hidden"
                    src={logoLight}
                  />
                  <img
                    alt="LendWise logo"
                    className="hidden h-12 w-12 dark:block"
                    src={logoDark}
                  />
                </div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                  Welcome back
                </h2>
                <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                  Sign in to continue managing your loan workspace.
                </p>
              </div>
              <FormField label="Email">
                <Input
                  leadingIcon={Mail}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  type="email"
                  value={form.email}
                />
              </FormField>
              <FormField label="Password">
                <Input
                  leadingIcon={Lock}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                  type="password"
                  value={form.password}
                />
              </FormField>
              <Button className="w-full" isLoading={isSubmitting} type="submit">
                Login <ArrowRight className="h-4 w-4" />
              </Button>
              <p className="text-center text-sm text-zinc-500 dark:text-zinc-400">
                New customer?{" "}
                <Link
                  className="font-semibold text-zinc-950 underline-offset-4 hover:underline dark:text-white"
                  to="/register"
                >
                  Create an account
                </Link>
              </p>
            </form>
          </Card>
        </section>
      </div>
    </main>
  );
}

export default Login;
