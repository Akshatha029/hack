import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ShieldCheck, Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./ThemeToggle";
import { useSearch } from "./SearchContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/workers", label: "Workers" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/profile/ramesh-kumar", label: "For Workers" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { query, setQuery } = useSearch();

  const onSearchFocus = () => {
    if (pathname !== "/workers" && pathname !== "/dashboard") navigate("/dashboard");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg transition-colors duration-300">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 group shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-trust shadow-soft group-hover:shadow-glow transition-shadow">
            <ShieldCheck className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-lg tracking-tight">
            Trust<span className="text-secondary">Gig</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${
                  isActive && l.to === pathname ? "text-primary" : "text-muted-foreground"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={onSearchFocus}
            placeholder="Search workers, jobs..."
            className="pl-9 h-9"
          />
        </div>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <Button size="sm" variant="trust" asChild>
            <Link to="/join">Join</Link>
          </Button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="p-2 rounded-md hover:bg-muted transition-colors"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border/60 bg-background animate-fade-in">
          <div className="container py-3 flex flex-col gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="pl-9"
              />
            </div>
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium hover:bg-muted transition-colors"
              >
                {l.label}
              </Link>
            ))}
            <Button variant="trust" className="mt-1" asChild>
              <Link to="/join" onClick={() => setOpen(false)}>Join as Worker</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
