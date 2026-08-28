import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold">
          About SmartJob AI
        </h1>

        <p className="mt-6 text-lg text-muted-foreground">
          SmartJob AI is an intelligent job platform designed
          to help candidates discover relevant opportunities
          and build a better career path.
        </p>

        <Link
          to="/jobs"
          className="mt-8 inline-block rounded-md bg-primary px-6 py-3 text-primary-foreground"
        >
          Explore Jobs
        </Link>
      </div>
    </main>
  );
}