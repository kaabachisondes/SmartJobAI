import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, BarChart3, BrainCircuit, Briefcase, Building2,
  FileSearch, LineChart, MapPin, MessagesSquare, Quote, Search,
  Sparkles, Star, Target, Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { JobCard } from "@/components/jobs/JobCard";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api } from "@/services/api";
import heroImage from "@/assets/hero.jpg"; // انسخ الصورة إلى client/src/assets/hero.jpg

const CATEGORIES = [
  { name: "Engineering", icon: BrainCircuit, openings: 1284 },
  { name: "Design", icon: Sparkles, openings: 412 },
  { name: "Data & AI", icon: LineChart, openings: 736 },
  { name: "Marketing", icon: Target, openings: 508 },
  { name: "Sales", icon: BarChart3, openings: 623 },
  { name: "Product", icon: Briefcase, openings: 291 },
];

const STEPS = [
  { icon: FileSearch, title: "Upload your CV", body: "Our AI reads your experience, extracts skills and scores your resume out of 100 with concrete fixes." },
  { icon: Target, title: "Get matched", body: "Every open role is compared against your profile and ranked by a real compatibility percentage." },
  { icon: MessagesSquare, title: "Prepare and apply", body: "Generate tailored cover letters and interview questions, then track every application in one place." },
];

const STATS = [
  { value: "18,400+", label: "Active job listings" },
  { value: "3,200", label: "Hiring companies" },
  { value: "92%", label: "Match accuracy" },
  { value: "47s", label: "Average CV analysis" },
];

const COMPANIES = ["Northwind Labs", "Atlas Analytics", "Lumen Health", "Signalcraft", "Corely", "Orbit Commerce"];

const TESTIMONIALS = [
  { quote: "The resume score told me exactly which three skills were missing. Two interviews later I had an offer.", name: "Alina Novak", role: "Frontend Engineer, hired at Northwind Labs" },
  { quote: "As a hiring manager I get a ranked shortlist instead of 300 PDFs. It cut our screening time in half.", name: "Marc Devereux", role: "Head of Talent, Shipwise" },
  { quote: "The interview generator produced questions almost identical to the real panel. That was uncanny.", name: "Priya Raman", role: "Data Analyst, Verde Energy" },
];

const FAQS = [
  { q: "Is SmartJob AI free for candidates?", a: "Yes. Creating a profile, uploading your CV, running AI analysis and applying to jobs is free for candidates." },
  { q: "How does the AI resume score work?", a: "Your CV is parsed into structured sections, then scored on clarity, impact, keyword coverage and role relevance." },
  { q: "Who can see my profile and CV?", a: "Only you, and the employers whose jobs you actively apply to." },
  { q: "Can I hire on SmartJob AI as a company?", a: "Yes. Register as an employer to publish jobs and use AI candidate ranking." },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    api.getJobs({ sort: "match" }).then((jobs) => setFeatured(jobs.slice(0, 6))).catch(console.error);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("location", location);
    navigate(`/jobs?${params.toString()}`);
  }

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="glow-surface pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="border-primary/25 bg-primary/10 text-primary inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold">
              <Sparkles className="size-3.5" /> AI matching, resume scoring & interview prep
            </span>
            <h1 className="mt-6 text-4xl leading-[1.05] font-extrabold sm:text-5xl lg:text-6xl">
              The smart way to find your <span className="text-gradient-primary">dream job</span>
            </h1>
            <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              SmartJob AI reads your CV, scores it, and ranks every open role by how well it actually fits you.
            </p>
            <form onSubmit={handleSearch} className="bg-card shadow-lift mt-8 flex flex-col gap-2 rounded-2xl border p-2 sm:flex-row">
              <div className="flex flex-1 items-center gap-2 px-3">
                <Search className="text-muted-foreground size-4 shrink-0" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Job title, skill or company" className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
              </div>
              <div className="border-border flex flex-1 items-center gap-2 px-3 sm:border-l">
                <MapPin className="text-muted-foreground size-4 shrink-0" />
                <Input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City or remote" className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0" />
              </div>
              <Button type="submit" variant="hero" size="lg">Search jobs</Button>
            </form>
            <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <span className="flex items-center gap-2"><Users className="text-primary size-4" /> 240k candidates</span>
              <span className="flex items-center gap-2"><Building2 className="text-primary size-4" /> 3,200 companies</span>
              <span className="flex items-center gap-2"><Star className="text-warning size-4" /> 4.8/5 average rating</span>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-primary absolute -inset-4 rounded-[2rem] opacity-15 blur-2xl" />
            <img src={heroImage} alt="Professionals collaborating" className="shadow-lift relative rounded-3xl border object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Popular categories</h2>
            <p className="text-muted-foreground mt-2 text-sm">Explore the fields hiring most actively this month.</p>
          </div>
          <Button asChild variant="ghost" className="gap-1">
            <Link to="/jobs">All jobs <ArrowRight className="size-4" /></Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link key={cat.name} to={`/jobs?category=${cat.name}`} className="card-elevated flex items-center gap-4 p-5">
              <span className="bg-accent text-accent-foreground flex size-11 items-center justify-center rounded-xl">
                <cat.icon className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">{cat.name}</span>
                <span className="text-muted-foreground block text-sm">{cat.openings.toLocaleString()} open roles</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface border-y">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">How SmartJob AI works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="card-elevated p-6">
                <div className="flex items-center gap-3">
                  <span className="bg-gradient-primary text-primary-foreground flex size-10 items-center justify-center rounded-xl">
                    <step.icon className="size-5" />
                  </span>
                  <span className="text-muted-foreground text-xs font-bold tracking-widest">STEP {i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Featured openings</h2>
            <p className="text-muted-foreground mt-2 text-sm">Hand-picked roles from companies hiring right now.</p>
          </div>
          <Button asChild variant="outline"><Link to="/jobs">Browse all jobs</Link></Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {featured.map((job) => <JobCard key={job._id || job.slug} job={job} />)}
        </div>
      </section>

      <section className="bg-surface border-y">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">Top companies hiring</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {COMPANIES.map((c) => (
              <div key={c} className="bg-card flex h-20 items-center justify-center rounded-xl border px-3 text-center text-sm font-semibold">{c}</div>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="card-elevated p-6 text-center">
                <p className="text-gradient-primary text-3xl font-extrabold">{s.value}</p>
                <p className="text-muted-foreground mt-1 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold sm:text-3xl">What people say</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.name} className="card-elevated p-6">
              <Quote className="text-primary size-6" />
              <blockquote className="mt-4 text-sm leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-5">
                <span className="block text-sm font-semibold">{t.name}</span>
                <span className="text-muted-foreground block text-xs">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-surface border-t">
        <div className="mx-auto max-w-3xl px-4 py-16">
          <h2 className="text-center text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-8">
            {FAQS.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="text-left text-base font-semibold">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="bg-gradient-primary shadow-primary mt-12 rounded-3xl p-8 text-center">
            <h3 className="text-primary-foreground text-2xl font-extrabold">Ready to find your next role?</h3>
            <p className="text-primary-foreground/85 mt-2 text-sm">Create a free candidate account and get started.</p>
            <Button asChild size="lg" variant="secondary" className="mt-6">
              <Link to="/auth?mode=register">Create free account</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}