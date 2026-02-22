import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { getJobById, saveCandidate } from "@/lib/store";
import { Job } from "@/lib/types";
import Navbar from "@/components/Navbar";
import { CheckCircle, XCircle } from "lucide-react";

const Apply = () => {
  const [searchParams] = useSearchParams();
  const jobId = searchParams.get("jobId");
  const [job, setJob] = useState<Job | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<"shortlisted" | "knocked_out" | null>(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!jobId) {
      setNotFound(true);
      return;
    }
    const found = getJobById(jobId);
    if (!found) {
      setNotFound(true);
      return;
    }
    setJob(found);
    setAnswers(new Array(found.questions.length).fill(-1));
  }, [jobId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required");
      return;
    }
    if (answers.some((a) => a === -1)) {
      setError("Please answer all questions");
      return;
    }

    const allCorrect = job!.questions.every((q, i) => q.correctIndex === answers[i]);
    const status = allCorrect ? "shortlisted" : "knocked_out";

    saveCandidate({
      name,
      email,
      jobId: job!.id,
      answers,
      status,
      submittedAt: new Date().toISOString(),
    });

    setResult(status);
  };

  if (notFound) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar variant="landing" />
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-foreground">Job Not Found</h1>
            <p className="mt-2 text-muted-foreground">This hiring link is invalid or has expired.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!job) return null;

  if (result) {
    const isShortlisted = result === "shortlisted";
    return (
      <div className="min-h-screen bg-background">
        <Navbar variant="landing" />
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
          <div className="w-full max-w-md animate-fade-in text-center">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
              <div
                className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
                  isShortlisted ? "bg-success/10" : "bg-destructive/10"
                }`}
              >
                {isShortlisted ? (
                  <CheckCircle className="h-8 w-8 text-success" />
                ) : (
                  <XCircle className="h-8 w-8 text-destructive" />
                )}
              </div>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                {isShortlisted ? "You're Shortlisted!" : "Knocked Out"}
              </h2>
              <p className="text-muted-foreground">
                {isShortlisted
                  ? "Congratulations! Your answers met the requirements. The recruiter will be in touch."
                  : "Unfortunately, your answers didn't meet the requirements for this role. Better luck next time!"}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar variant="landing" />
      <div className="mx-auto max-w-2xl px-4 py-12 animate-fade-in">
        <div className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-card">
          <h1 className="mb-2 text-2xl font-bold text-foreground">{job.title}</h1>
          <p className="whitespace-pre-wrap text-sm text-muted-foreground">{job.description}</p>
        </div>

        {error && (
          <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-4">
            <h2 className="font-semibold text-foreground">Your Information</h2>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="you@email.com"
              />
            </div>
          </div>

          {/* Questions */}
          {job.questions.map((q, qIdx) => (
            <div key={qIdx} className="rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="mb-4 font-medium text-foreground">
                {qIdx + 1}. {q.question}
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oIdx) => (
                  <label
                    key={oIdx}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition-colors ${
                      answers[qIdx] === oIdx
                        ? "border-primary bg-accent text-accent-foreground"
                        : "border-border bg-background text-foreground hover:bg-secondary"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`q-${qIdx}`}
                      checked={answers[qIdx] === oIdx}
                      onChange={() => {
                        const updated = [...answers];
                        updated[qIdx] = oIdx;
                        setAnswers(updated);
                      }}
                      className="sr-only"
                    />
                    <div
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        answers[qIdx] === oIdx ? "border-primary bg-primary" : "border-input"
                      }`}
                    >
                      {answers[qIdx] === oIdx && <div className="h-1.5 w-1.5 rounded-full bg-primary-foreground" />}
                    </div>
                    {opt.text}
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default Apply;
