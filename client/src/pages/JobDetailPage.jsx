import { Link, useParams } from "react-router-dom";

export default function JobDetailPage() {
  const { id } = useParams();

  return (
    <main className="container mx-auto px-4 py-10">
      <Link
        to="/jobs"
        className="text-sm text-muted-foreground hover:underline"
      >
        ← Back to jobs
      </Link>

      <div className="mt-8 rounded-xl border bg-card p-8">
        <h1 className="text-3xl font-bold">
          Job Details
        </h1>

        <p className="mt-4 text-muted-foreground">
          Job ID: {id}
        </p>
      </div>
    </main>
  );
}