import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, PlusCircle, BarChart3 } from "lucide-react";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/create-job", label: "Create Link", icon: PlusCircle },
];

const DashboardSidebar = () => {
  const location = useLocation();

  return (
    <aside className="hidden w-60 shrink-0 border-r border-border bg-card md:block">
      <div className="flex h-16 items-center border-b border-border px-5">
        <Link to="/" className="text-lg font-bold tracking-tight text-foreground">
          DM<span className="text-primary">less</span>
        </Link>
      </div>
      <nav className="flex flex-col gap-1 p-3">
        {links.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
