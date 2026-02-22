import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCurrentUser, getJobsByRecruiter, getCandidatesByRecruiter, getCandidatesByJob } from "@/lib/store";
import { Job, Candidate } from "@/lib/types";
import DashboardLayout from "@/components/DashboardLayout";
import { Users, XCircle, CheckCircle, PlusCircle, Copy, Check } from "lucide-react";

const Dashboard = () => {
  const user = getCurrentUser();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      setJobs(getJobsByRecruiter(user.email));
      setCandidates(getCandidatesByRecruiter(user.email));
    }
  }, [user]);

  const total = candidates.length;
  const shortlisted = candidates.filter((c) => c.status === "shortlisted").length;
  const knockedOut = candidates.filter((c) => c.status === "knocked_out").length;

  const copyLink = (jobId: string) => {
    const url = `${window.location.origin}/apply?jobId=${jobId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(jobId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const stats = [
    { label: "Total Applications", value: total, icon: Users, color: "text-primary" },
    { label: "Knocked Out", value: knockedOut, icon: XCircle, color: "text-destructive" },
    { label: "Shortlisted", value: shortlisted, icon: CheckCircle, color: "text-success" },
  ];

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-8">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <div className="mb-3 flex items-center gap-2">
                <s.icon className={`h-4 w-4 ${s.color}`} />
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </div>
              <span className="text-3xl font-bold text-foreground">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Your Hiring Links</h2>
          <Link
            to="/create-job"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <PlusCircle className="h-4 w-4" />
            Create Hiring Link
          </Link>
        </div>

        {/* Jobs list */}
        {jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <p className="text-muted-foreground">No hiring links yet. Create your first one!</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {jobs.map((job) => {
              const jobCandidates = getCandidatesByJob(job.id);
              return (
                <div
                  key={job.id}
                  className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">{job.title}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {jobCandidates.length} application{jobCandidates.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <button
                    onClick={() => copyLink(job.id)}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent"
                  >
                    {copiedId === job.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy Link
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
