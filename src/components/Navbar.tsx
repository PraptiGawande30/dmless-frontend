import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "@/lib/store";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  variant?: "landing" | "app";
}

const Navbar = ({ variant = "landing" }: NavbarProps) => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-bold tracking-tight text-foreground">
          DM<span className="text-primary">less</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-3 md:flex">
          {variant === "landing" && !user && (
            <>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Sign Up
              </Link>
            </>
          )}
          {user && (
            <>
              <span className="text-sm text-muted-foreground">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-card px-4 py-3 md:hidden animate-fade-in">
          {variant === "landing" && !user && (
            <div className="flex flex-col gap-2">
              <Link to="/login" className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground">Login</Link>
              <Link to="/signup" className="rounded-lg bg-primary px-4 py-2 text-center text-sm font-medium text-primary-foreground">Sign Up</Link>
            </div>
          )}
          {user && (
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
