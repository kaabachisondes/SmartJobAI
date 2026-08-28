import { Link } from "react-router-dom";
import { Bookmark, Building2, MapPin, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatSalary } from "@/lib/utils";

export function JobCard({ job }) {
  return (
    <article className="card-elevated relative p-5">
      <div className="flex items-start gap-4">
        <span className="bg-accent text-accent-foreground flex size-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold">
          {job.companyInitials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-base font-bold">
                <Link to={`/jobs/${job.slug || job._id || job.id}`} className="before:absolute before:inset-0">
                  {job.title}
                </Link>
              </h3>
              <p className="text-muted-foreground mt-0.5 flex items-center gap-1.5 text-sm">
                <Building2 className="size-3.5" /> {job.company}
              </p>
            </div>
            <Badge variant="secondary" className="shrink-0 gap-1">
              {job.matchScore}% match
            </Badge>
          </div>

          <div className="text-muted-foreground mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
            <span className="flex items-center gap-1.5">
              <MapPin className="size-3.5" /> {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Wallet className="size-3.5" /> {formatSalary(job.salaryMin, job.salaryMax)}
            </span>
            <span className="flex items-center gap-1.5">
              <Bookmark className="size-3.5" /> {job.postedDaysAgo}d ago
            </span>
          </div>

          <p className="text-muted-foreground mt-3 line-clamp-2 text-sm">{job.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {job.remote && <Badge variant="outline">Remote</Badge>}
            <Badge variant="outline">{job.experience}</Badge>
            <Badge variant="outline">{job.type}</Badge>
            <Badge variant="outline">{job.category}</Badge>
          </div>
        </div>
      </div>
    </article>
  );
}