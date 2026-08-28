import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Search, SlidersHorizontal, X } from "lucide-react";
import { JobCard } from "@/components/jobs/JobCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { api } from "@/services/api";

const JOB_CATEGORIES = ["Engineering", "Design", "Data & AI", "Marketing", "Sales", "Finance", "Product", "Customer Success"];
const EXPERIENCE_LEVELS = ["Internship", "Junior", "Mid", "Senior", "Lead"];

export default function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const q = searchParams.get("q") || "";
  const location = searchParams.get("location") || "";
  const category = searchParams.get("category") || "";
  const experience = searchParams.get("experience") || "";
  const remote = searchParams.get("remote") === "true";
  const minSalary = Number(searchParams.get("minSalary") || 0);
  const sort = searchParams.get("sort") || "match";

  function update(patch) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([k, v]) => {
      if (v === undefined || v === "" || v === false || v === 0) next.delete(k);
      else next.set(k, String(v));
    });
    setSearchParams(next);
  }

  useEffect(() => {
    setLoading(true);
    api.getJobs({ q, location, category, experience, remote: remote || undefined, minSalary: minSalary || undefined, sort })
      .then(setJobs)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [q, location, category, experience, remote, minSalary, sort]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold sm:text-4xl">Find your next role</h1>
      <p className="text-muted-foreground mt-2 text-sm">{jobs.length} jobs matching your filters.</p>

      <div className="bg-card shadow-soft mt-6 flex flex-col gap-2 rounded-2xl border p-2 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 px-3">
          <Search className="text-muted-foreground size-4" />
          <Input value={q} onChange={(e) => update({ q: e.target.value })} placeholder="Job title, skill or company" className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
        <div className="border-border flex flex-1 items-center gap-2 px-3 sm:border-l">
          <MapPin className="text-muted-foreground size-4" />
          <Input value={location} onChange={(e) => update({ location: e.target.value })} placeholder="City or remote" className="border-0 bg-transparent shadow-none focus-visible:ring-0" />
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="card-elevated h-fit p-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-bold"><SlidersHorizontal className="size-4" /> Filters</h2>
            {(q || location || category || experience || remote || minSalary) && (
              <Button variant="ghost" size="sm" onClick={() => setSearchParams({})}><X className="size-3.5" /> Clear</Button>
            )}
          </div>
          <div className="mt-6 space-y-6">
            <div>
              <Label className="text-xs font-semibold">Category</Label>
              <Select value={category || "all"} onValueChange={(v) => update({ category: v === "all" ? "" : v })}>
                <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {JOB_CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold">Experience</Label>
              <Select value={experience || "all"} onValueChange={(v) => update({ experience: v === "all" ? "" : v })}>
                <SelectTrigger className="mt-2"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any level</SelectItem>
                  {EXPERIENCE_LEVELS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-xs font-semibold">Minimum salary: €{(minSalary / 1000).toFixed(0)}k</Label>
              <Slider className="mt-4" min={0} max={140000} step={5000} value={[minSalary]} onValueChange={([v]) => update({ minSalary: v })} />
            </div>
            <div className="flex items-center gap-2.5">
              <Checkbox id="remote" checked={remote} onCheckedChange={(c) => update({ remote: c === true })} />
              <Label htmlFor="remote">Remote only</Label>
            </div>
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {category && <Badge variant="secondary">{category}</Badge>}
              {experience && <Badge variant="secondary">{experience}</Badge>}
              {remote && <Badge variant="secondary">Remote</Badge>}
            </div>
            <Select value={sort} onValueChange={(v) => update({ sort: v })}>
              <SelectTrigger className="w-[170px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="match">Best match</SelectItem>
                <SelectItem value="recent">Most recent</SelectItem>
                <SelectItem value="salary">Highest salary</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="mt-5 grid gap-4">
            {loading ? <p className="text-muted-foreground">Loading...</p> : jobs.map((job) => <JobCard key={job._id || job.slug} job={job} />)}
            {!loading && jobs.length === 0 && (
              <div className="card-elevated p-10 text-center">
                <p className="font-semibold">No jobs match those filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}