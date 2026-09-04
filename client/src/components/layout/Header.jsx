import { Link, useNavigate } from "react-router-dom";
import { Briefcase, LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/jobs", label: "Jobs" },
  { to: "/about", label: "About" },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  console.log("USER ROLE:", user?.role);
  console.log("USER:", user);

  function handleSignOut() {
    logout();
    navigate("/", { replace: true });
  }

  const initials = user?.fullName
    ?.split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="bg-gradient-primary shadow-primary flex size-9 items-center justify-center rounded-xl">
            <Briefcase className="text-primary-foreground size-4.5" strokeWidth={2.4} />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            SmartJob <span className="text-gradient-primary">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-muted-foreground hover:text-foreground rounded-lg px-3.5 py-2 text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="size-4.5" /> : <Moon className="size-4.5" />}
          </Button>
          {user?.role === "employer" || user?.role === "admin" ? (
    <Button asChild variant="outline" className="rounded-xl">
      <Link to="/post-job">Post a job</Link>
    </Button>
  ) : null}

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2 rounded-xl">
                  <span className="bg-gradient-primary text-primary-foreground flex size-6 items-center justify-center rounded-full text-[11px] font-bold">
                    {initials || user.email?.[0]?.toUpperCase()}
                  </span>
                  <span className="hidden text-sm sm:inline">{role ?? "Account"}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="truncate text-xs font-normal">
                  {user.email}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleSignOut}>
                  <LogOut className="size-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button asChild variant="ghost">
                <Link to="/auth?mode=login">Sign in</Link>
              </Button>
              <Button asChild variant="hero">
                <Link to="/auth?mode=register">Get started</Link>
              </Button>
            </div>
          )}

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-border/70 bg-background border-t px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="hover:bg-accent rounded-lg px-3 py-2.5 text-sm font-medium"
              >
                {link.label}
              </Link>
              
            ))}
            {!user && (
              <Link
                to="/auth?mode=register"
                onClick={() => setMobileOpen(false)}
                className="bg-gradient-primary text-primary-foreground mt-1 rounded-lg px-3 py-2.5 text-center text-sm font-semibold"
              >
                Get started
              </Link>
            )}
            {user && (role === "employer" || role === "admin") && (
  <Button asChild variant="outline" className="hidden sm:flex">
    <Link to="/post-job">Post a job</Link>
  </Button>
)}
{/* زر Post a job — يظهر فقط للـ employer */}
{user && (role === "employer" || role === "admin") && (
  <Button asChild variant="outline">
    <Link to="/post-job">Post a job</Link>
  </Button>
  
)}
          </nav>
        </div>
      )}
    </header>
  );
}