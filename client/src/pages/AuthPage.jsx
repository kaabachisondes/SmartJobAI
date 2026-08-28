import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Briefcase, Loader2, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/context/AuthContext";

const credentialsSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").max(255),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});

const registerSchema = credentialsSchema.extend({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
});

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const modeParam = searchParams.get("mode");
  const navigate = useNavigate();
  const { user, login, register } = useAuth();

  const [activeMode, setActiveMode] = useState(modeParam === "register" ? "register" : "login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("candidate");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    if (modeParam === "register" || modeParam === "login") {
      setActiveMode(modeParam);
    }
  }, [modeParam]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (activeMode === "register") {
        const parsed = registerSchema.safeParse({ fullName, email, password });
        if (!parsed.success) throw new Error(parsed.error.issues[0].message);
        await register({ ...parsed.data, role });
        toast.success("Welcome to SmartJob AI");
        navigate("/", { replace: true });
      } else {
        const parsed = credentialsSchema.safeParse({ email, password });
        if (!parsed.success) throw new Error(parsed.error.issues[0].message);
        await login(parsed.data.email, parsed.data.password);
        toast.success("Signed in");
        navigate("/", { replace: true });
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative overflow-hidden">
      <div className="glow-surface pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative mx-auto flex max-w-md flex-col px-4 py-14">
        <div className="text-center">
          <h1 className="text-3xl font-extrabold">
            {activeMode === "register" ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-muted-foreground mt-2 text-sm">
            The smart way to find your dream job.
          </p>
        </div>

        <div className="card-elevated mt-8 p-6 hover:translate-y-0">
          <Tabs value={activeMode} onValueChange={setActiveMode}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Sign in</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
          </Tabs>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {activeMode === "register" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full name</Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Moreau"
                    maxLength={100}
                  />
                </div>

                <div className="space-y-2">
                  <Label>I am a</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: "candidate", label: "Candidate", icon: UserRound },
                      { value: "employer", label: "Employer", icon: Briefcase },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setRole(option.value)}
                        className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-medium transition-colors ${
                          role === option.value
                            ? "border-primary bg-accent text-accent-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        <option.icon className="size-4" /> {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
            </div>

            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
              {submitting && <Loader2 className="size-4 animate-spin" />}
              {activeMode === "register" ? "Create account" : "Sign in"}
            </Button>
          </form>
        </div>

        <p className="text-muted-foreground mt-6 text-center text-xs">
          By continuing you agree to the SmartJob AI terms.{" "}
          <Link to="/about" className="text-primary hover:underline">
            About us
          </Link>
        </p>
      </div>
    </div>
  );
}