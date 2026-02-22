import { useNavigate } from "react-router-dom";
import { logout } from "@/lib/store";
import { LogOut, Menu } from "lucide-react";
import { Recruiter } from "@/lib/types";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, PlusCircle } from "lucide-react";

const DashboardTopbar = ({ user }: { user: Recruiter }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileNav, setMobileNav] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/create-job", label: "Create Link", icon: PlusCircle },
  ];

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button className="md:hidden text-foreground" onClick={() => setMobileNav(!mobileNav)}>
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm text-muted-foreground">
            Welcome, <span className="font-medium text-foreground">{user.name}</span>
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </header>

      {mobileNav && (
        <div className="border-b border-border bg-card p-3 md:hidden animate-fade-in">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setMobileNav(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                location.pathname === to
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:bg-secondary"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
};

export default DashboardTopbar;
