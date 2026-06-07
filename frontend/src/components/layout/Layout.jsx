import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BadgeIndianRupee,
  CircleUserRound,
  CreditCard,
  FilePlus2,
  Files,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  UsersRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import logoDark from "../../assets/lendwise-logo-dark.svg";
import logoLight from "../../assets/lendwise-logo-light.svg";
import Button from "../ui/Button";

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "ADMIN";
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("plms_theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("plms_theme", isDark ? "dark" : "light");
  }, [isDark]);

  const links = isAdmin
    ? [
        ["/admin", "Dashboard", <LayoutDashboard className="h-4 w-4" />, true],
        ["/admin/customers", "Customers", <UsersRound className="h-4 w-4" />],
        ["/admin/loans", "Loans", <Files className="h-4 w-4" />],
        ["/admin/payments", "Payments", <CreditCard className="h-4 w-4" />],
        [
          "/admin/loan-types",
          "Loan Types",
          <BadgeIndianRupee className="h-4 w-4" />,
        ],
      ]
    : [
        [
          "/customer",
          "Dashboard",
          <LayoutDashboard className="h-4 w-4" />,
          true,
        ],
        [
          "/customer/apply-loan",
          "Apply Loan",
          <FilePlus2 className="h-4 w-4" />,
        ],
        ["/customer/loans", "My Loans", <Files className="h-4 w-4" />],
        ["/customer/payments", "Payments", <CreditCard className="h-4 w-4" />],
        [
          "/customer/profile",
          "Profile",
          <CircleUserRound className="h-4 w-4" />,
        ],
        [
          "/customer/guarantors",
          "Guarantor",
          <ShieldCheck className="h-4 w-4" />,
        ],
      ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="relative min-h-screen bg-zinc-50 text-zinc-950 dark:bg-zinc-950 dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-32 left-1/2 h-72 w-[520px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl dark:bg-blue-500/20" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl dark:bg-emerald-400/10" />
      </div>
      <div
        className={`fixed inset-0 z-30 bg-zinc-950/40 backdrop-blur-sm transition lg:hidden ${isSidebarOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setIsSidebarOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 transform flex-col border-r border-zinc-200/80 bg-white/95 p-4 shadow-2xl backdrop-blur transition duration-300 dark:border-zinc-800/80 dark:bg-zinc-950/95 lg:translate-x-0 lg:shadow-none ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              alt="LendWise logo"
              className="h-10 w-10 flex-none dark:hidden"
              src={logoLight}
            />
            <img
              alt="LendWise logo"
              className="hidden h-10 w-10 flex-none dark:block"
              src={logoDark}
            />
            <div className="min-w-0">
              <div className="font-display text-base font-semibold leading-5">
                LendWise
              </div>
              <div className="text-xs font-medium leading-5 text-zinc-500 dark:text-zinc-400">
                Loan workspace
              </div>
            </div>
          </div>
          <button
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="grid gap-1">
          {links.map(([to, label, icon, isExact]) => (
            <NavLink
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? "bg-zinc-950 text-white dark:bg-white dark:text-zinc-950"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
                }`
              }
              key={to}
              end={isExact}
              onClick={() => setIsSidebarOpen(false)}
              to={to}
            >
              <span className="flex-none">{icon}</span>
              <span className="flex-1 whitespace-normal leading-5">
                {label}
              </span>
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm font-semibold">{user?.name || "User"}</p>
          <p className="mt-1 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {user?.role}
          </p>
        </div>
      </aside>
      <main className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-zinc-200/80 bg-white/80 px-4 backdrop-blur dark:border-zinc-800/80 dark:bg-zinc-950/80 sm:px-6 lg:px-8">
          <button
            aria-label="Open sidebar"
            className="rounded-lg p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800 lg:hidden"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-semibold">LendWise</p>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Modern lending operations
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button
              aria-label="Toggle dark mode"
              className="grid h-10 w-10 place-items-center rounded-xl border border-zinc-200 bg-white text-zinc-700 transition hover:-translate-y-0.5 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              onClick={() => setIsDark((value) => !value)}
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <Button onClick={handleLogout} variant="secondary">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
