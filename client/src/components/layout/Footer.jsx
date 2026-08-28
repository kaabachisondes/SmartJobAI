import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";

const COLUMNS = [
  {
    title: "Candidates",
    links: [
      { label: "Browse jobs", to: "/jobs" },
      { label: "Create account", to: "/auth?mode=register" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", to: "/about" },
      { label: "Home", to: "/" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-border/70 bg-surface border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="bg-gradient-primary flex size-9 items-center justify-center rounded-xl">
              <Briefcase className="text-primary-foreground size-4.5" strokeWidth={2.4} />
            </span>
            <span className="font-display text-lg font-extrabold">
              SmartJob <span className="text-gradient-primary">AI</span>
            </span>
          </div>
          <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-relaxed">
            The smart way to find your dream job. AI resume scoring, job matching and interview
            preparation in one place.
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold">{column.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-muted-foreground hover:text-primary text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-border/70 border-t">
        <p className="text-muted-foreground mx-auto max-w-6xl px-4 py-6 text-xs">
          © {new Date().getFullYear()} SmartJob AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}