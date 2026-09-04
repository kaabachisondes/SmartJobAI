import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/services/api";

const CATEGORIES = [
  "Engineering", "Design", "Data & AI", "Marketing",
  "Sales", "Finance", "Product", "Customer Success",
];
const EXPERIENCES = ["Internship", "Junior", "Mid", "Senior", "Lead"];
const TYPES = ["Full-time", "Part-time", "Contract", "Internship"];

export default function PostJobPage() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    company: "",
    companyInitials: "",
    location: "",
    remote: false,
    category: "",
    experience: "",
    salaryMin: "",
    salaryMax: "",
    type: "Full-time",
    summary: "",
    description: "",
    requirements: "",
    benefits: "",
    skills: "",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Sign in required</h1>
        <p className="text-muted-foreground mt-2">
          You need an employer account to post jobs.
        </p>
        <Button className="mt-6" onClick={() => navigate("/auth?mode=login")}>
          Sign in
        </Button>
      </div>
    );
  }

  if (role !== "employer" && role !== "admin") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Employers only</h1>
        <p className="text-muted-foreground mt-2">
          Only employer accounts can post jobs.
        </p>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        salaryMin: Number(form.salaryMin),
        salaryMax: Number(form.salaryMax),
        description: form.description.split("\n").filter(Boolean),
        requirements: form.requirements.split("\n").filter(Boolean),
        benefits: form.benefits
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        skills: form.skills
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };

      await api.createJob(payload);
      toast.success("Job posted successfully!");
      navigate("/jobs");
    } catch (err) {
      toast.error(err.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Post a new job</h1>
      <p className="text-muted-foreground mt-2 text-sm">
        Fill the form to publish a job offer.
      </p>

      <form onSubmit={handleSubmit} className="card-elevated mt-8 space-y-5 p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Job title *</Label>
            <Input
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="Senior Frontend Engineer"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Company *</Label>
            <Input
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              placeholder="Northwind Labs"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Company initials</Label>
            <Input
              value={form.companyInitials}
              onChange={(e) => update("companyInitials", e.target.value)}
              placeholder="NL"
              maxLength={3}
            />
          </div>
          <div className="space-y-2">
            <Label>Location *</Label>
            <Input
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              placeholder="Tunis, Tunisia"
              required
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="remote"
            checked={form.remote}
            onCheckedChange={(c) => update("remote", c === true)}
          />
          <Label htmlFor="remote">Remote friendly</Label>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Category *</Label>
            <Select value={form.category} onValueChange={(v) => update("category", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Experience *</Label>
            <Select value={form.experience} onValueChange={(v) => update("experience", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                {EXPERIENCES.map((e) => (
                  <SelectItem key={e} value={e}>
                    {e}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={form.type} onValueChange={(v) => update("type", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>Salary min (€) *</Label>
            <Input
              type="number"
              value={form.salaryMin}
              onChange={(e) => update("salaryMin", e.target.value)}
              placeholder="50000"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Salary max (€) *</Label>
            <Input
              type="number"
              value={form.salaryMax}
              onChange={(e) => update("salaryMax", e.target.value)}
              placeholder="80000"
              required
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Short summary *</Label>
          <Textarea
            value={form.summary}
            onChange={(e) => update("summary", e.target.value)}
            placeholder="One or two sentences about the role"
            rows={2}
            required
          />
        </div>

        <div className="space-y-2">
          <Label>Description (one paragraph per line)</Label>
          <Textarea
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            placeholder="About the role..."
            rows={4}
          />
        </div>

        <div className="space-y-2">
          <Label>Requirements (one per line)</Label>
          <Textarea
            value={form.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            placeholder="5+ years experience..."
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label>Benefits (comma separated)</Label>
          <Input
            value={form.benefits}
            onChange={(e) => update("benefits", e.target.value)}
            placeholder="Remote, Equity, Learning budget"
          />
        </div>

        <div className="space-y-2">
          <Label>Skills (comma separated)</Label>
          <Input
            value={form.skills}
            onChange={(e) => update("skills", e.target.value)}
            placeholder="React, TypeScript, Node.js"
          />
        </div>

        <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          Publish job
        </Button>
      </form>
    </div>
  );
}