import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Zap, Link2, BarChart3, ArrowRight } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Auto Knockout Questions",
    description: "Screen candidates instantly with smart MCQ-based knockout questions. Only qualified talent gets through.",
  },
  {
    icon: Link2,
    title: "Shareable Hiring Link",
    description: "Generate a unique link for each position. Share it anywhere — social media, job boards, or direct messages.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Track applications, shortlisted candidates, and knockout rates from your recruiter dashboard.",
  },
];

const Landing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar variant="landing" />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.08),transparent_70%)]" />
        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:py-32 lg:py-40">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-card animate-fade-in">
            <Zap className="h-3.5 w-3.5 text-primary" />
            Smart Hiring Infrastructure
          </div>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-fade-in">
            Create Smart Hiring Links
            <br />
            <span className="bg-gradient-to-r from-primary to-[hsl(260,80%,60%)] bg-clip-text text-transparent">
              with Auto Knockout Screening
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground animate-fade-in">
            Stop wasting time on unqualified candidates. DMless lets you create intelligent hiring links
            that automatically screen applicants before they reach your inbox.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center animate-fade-in">
            <Link
              to="/signup"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elevated transition-all hover:bg-primary/90 hover:shadow-card-hover"
            >
              Create Hiring Link
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground shadow-card transition-all hover:shadow-card-hover"
            >
              Recruiter Login
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={i}
              className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-card-hover"
            >
              <div className="mb-4 inline-flex rounded-xl bg-accent p-3 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <span className="text-sm font-semibold text-foreground">
            DM<span className="text-primary">less</span>
          </span>
          <span className="text-xs text-muted-foreground">© 2026 DMless. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
