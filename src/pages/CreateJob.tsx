import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, saveJob, generateId } from "@/lib/store";
import { MCQuestion } from "@/lib/types";
import DashboardLayout from "@/components/DashboardLayout";
import { PlusCircle, Trash2, Copy, Check } from "lucide-react";

const emptyQuestion = (): MCQuestion => ({
  question: "",
  options: [{ text: "" }, { text: "" }, { text: "" }, { text: "" }],
  correctIndex: 0,
});

const CreateJob = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [questions, setQuestions] = useState<MCQuestion[]>([emptyQuestion()]);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const addQuestion = () => {
    if (questions.length >= 5) return;
    setQuestions([...questions, emptyQuestion()]);
  };

  const removeQuestion = (idx: number) => {
    setQuestions(questions.filter((_, i) => i !== idx));
  };

  const updateQuestion = (idx: number, field: string, value: string) => {
    const updated = [...questions];
    (updated[idx] as any)[field] = value;
    setQuestions(updated);
  };

  const updateOption = (qIdx: number, oIdx: number, value: string) => {
    const updated = [...questions];
    updated[qIdx].options[oIdx].text = value;
    setQuestions(updated);
  };

  const setCorrectAnswer = (qIdx: number, oIdx: number) => {
    const updated = [...questions];
    updated[qIdx].correctIndex = oIdx;
    setQuestions(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim()) {
      setError("Title and description are required");
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.question.trim()) {
        setError(`Question ${i + 1} text is required`);
        return;
      }
      for (let j = 0; j < q.options.length; j++) {
        if (!q.options[j].text.trim()) {
          setError(`Question ${i + 1}, Option ${j + 1} is required`);
          return;
        }
      }
    }

    const jobId = generateId();
    saveJob({
      id: jobId,
      title,
      description,
      questions,
      recruiterEmail: user!.email,
      createdAt: new Date().toISOString(),
    });

    const link = `${window.location.origin}/apply?jobId=${jobId}`;
    setGeneratedLink(link);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (generatedLink) {
    return (
      <DashboardLayout>
        <div className="mx-auto max-w-md animate-fade-in text-center">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
              <Check className="h-6 w-6 text-success" />
            </div>
            <h2 className="mb-2 text-xl font-bold text-foreground">Hiring Link Created!</h2>
            <p className="mb-6 text-sm text-muted-foreground">Share this link with candidates</p>
            <div className="mb-4 rounded-lg border border-border bg-secondary p-3 text-left">
              <code className="break-all text-xs text-foreground">{generatedLink}</code>
            </div>
            <div className="flex gap-3">
              <button
                onClick={copyLink}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                {copied ? (
                  <><Check className="h-4 w-4" /> Copied!</>
                ) : (
                  <><Copy className="h-4 w-4" /> Copy Link</>
                )}
              </button>
              <button
                onClick={() => navigate("/dashboard")}
                className="flex-1 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-2xl animate-fade-in">
        <h1 className="mb-6 text-2xl font-bold text-foreground">Create Hiring Link</h1>

        {error && (
          <div className="mb-4 rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Job Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="e.g. Senior React Developer"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Job Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none resize-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                placeholder="Describe the role, responsibilities, and requirements..."
              />
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Knockout Questions</h2>
              {questions.length < 5 && (
                <button
                  type="button"
                  onClick={addQuestion}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Question
                </button>
              )}
            </div>

            {questions.map((q, qIdx) => (
              <div key={qIdx} className="rounded-2xl border border-border bg-card p-5 shadow-card space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <label className="mb-1.5 block text-sm font-medium text-foreground">
                      Question {qIdx + 1}
                    </label>
                    <input
                      type="text"
                      value={q.question}
                      onChange={(e) => updateQuestion(qIdx, "question", e.target.value)}
                      className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                      placeholder="Enter your question..."
                    />
                  </div>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(qIdx)}
                      className="mt-7 text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name={`correct-${qIdx}`}
                        checked={q.correctIndex === oIdx}
                        onChange={() => setCorrectAnswer(qIdx, oIdx)}
                        className="h-4 w-4 accent-primary"
                      />
                      <input
                        type="text"
                        value={opt.text}
                        onChange={(e) => updateOption(qIdx, oIdx, e.target.value)}
                        className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                        placeholder={`Option ${oIdx + 1}`}
                      />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">Select the radio button next to the correct answer</p>
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Generate Hiring Link
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default CreateJob;
