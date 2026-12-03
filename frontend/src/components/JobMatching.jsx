
import { useState } from "react";
import { UploadCloud, FileText, Sparkles } from "lucide-react";
import API from "../services/api";

function JobMatching({ onBack }) {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState("");

  const handleMatch = async () => {
    if (!file) {
      setError("Please select your resume first.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please paste the job description.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("job_description", jobDescription);

    try {
      setLoading(true);
      setError("");
      setAnalysis(null);

      const response = await API.post("/resume/match", formData);

      setAnalysis(response.data.analysis);
    } catch (err) {
      console.error("Job matching error:", err);

      const detail = err.response?.data?.detail;

      if (typeof detail === "string") {
        setError(detail);
      } else if (Array.isArray(detail)) {
        setError(
          detail.map((item) => item.msg || String(item)).join(", ")
        );
      } else if (err.response) {
        setError(`Server error: ${err.response.status}`);
      } else {
        setError("Unable to connect to the backend.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white md:p-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-purple-400">
            <Sparkles size={20} />
            <span className="text-sm font-medium">
              AI-POWERED JOB MATCHING
            </span>
          </div>

          <div className="mt-2 flex items-center gap-4">
            
            <h1 className="text-3xl font-bold">
              Job Description Matching
            </h1>
          </div>

          <p className="mt-2 text-slate-400">
            Discover how well your resume matches a job opportunity.
          </p>
        </div>

        {/* Input Section */}
        <div className="space-y-6 rounded-2xl border border-purple-500/20 bg-slate-900 p-8">

          {/* Resume Upload */}
          <div>
            <label className="mb-3 block font-medium">
              Upload Your Resume
            </label>

            <div className="rounded-xl border border-dashed border-slate-700 bg-slate-950 p-6">
              <div className="flex flex-col items-center text-center">
                <UploadCloud size={40} className="text-purple-400" />

                <p className="mt-3 text-sm text-slate-400">
                  Select your PDF resume (maximum 5 MB).
                </p>

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={(e) => {
                    setFile(e.target.files[0] || null);
                    setError("");
                    setAnalysis(null);
                  }}
                  className="mt-4 block w-full max-w-sm text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-purple-600 file:px-4 file:py-2 file:text-white hover:file:bg-purple-700"
                />

                {file && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-emerald-400">
                    <FileText size={18} />
                    <span>{file.name}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Job Description */}
          <div>
            <label className="mb-3 block font-medium">
              Paste Job Description
            </label>

            <textarea
              value={jobDescription}
              onChange={(e) => {
                setJobDescription(e.target.value);
                setError("");
                setAnalysis(null);
              }}
              rows={8}
              placeholder="Paste the complete job description here..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-white outline-none transition focus:border-purple-500"
            />
          </div>

          <button
            onClick={handleMatch}
            disabled={loading}
            className="rounded-lg bg-purple-600 px-8 py-3 font-medium !text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Matching Your Resume..." : "Match My Resume"}
          </button>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}
        </div>

        {/* Results */}
        {analysis && (
          <div className="mt-8 space-y-6">

            {/* Match Score */}
            <div className="rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950 to-slate-900 p-8">
              <p className="text-sm font-medium text-purple-300">
                YOUR JOB MATCH SCORE
              </p>

              <div className="mt-4 flex items-end gap-3">
                <h2 className="text-6xl font-bold">
                  {analysis.match_percentage}
                </h2>
                <span className="mb-2 text-xl text-slate-400">/100</span>
              </div>

              <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-700">
                <div
                  className="h-full rounded-full bg-purple-500 transition-all duration-700"
                  style={{
                    width: `${Math.min(100, Math.max(0, Number(analysis.match_percentage) || 0))}%`,
                  }}
                />
              </div>
            </div>

            {/* Overall Assessment */}
            {analysis.overall_assessment && (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                <h3 className="text-lg font-semibold text-purple-400">
                  Overall Assessment
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  {analysis.overall_assessment}
                </p>
              </div>
            )}

            {/* Detailed Feedback */}
            {[
              {
                key: "matching_skills",
                title: "Matching Skills",
                color: "text-emerald-400",
                border: "border-emerald-500/20",
                background: "bg-emerald-500/5",
              },
              {
                key: "missing_skills",
                title: "Missing Skills",
                color: "text-orange-400",
                border: "border-orange-500/20",
                background: "bg-orange-500/5",
              },
              {
                key: "strengths",
                title: "Your Strengths",
                color: "text-blue-400",
                border: "border-blue-500/20",
                background: "bg-blue-500/5",
              },
              {
                key: "experience_gaps",
                title: "Experience Gaps",
                color: "text-red-400",
                border: "border-red-500/20",
                background: "bg-red-500/5",
              },
              {
                key: "recommendations",
                title: "Recommendations",
                color: "text-purple-400",
                border: "border-purple-500/20",
                background: "bg-purple-500/5",
              },
            ].map((section) => {
              const items = analysis[section.key];

              if (!Array.isArray(items) || items.length === 0) {
                return null;
              }

              return (
                <div
                  key={section.key}
                  className={`rounded-xl border ${section.border} ${section.background} p-6`}
                >
                  <h3 className={`text-lg font-semibold ${section.color}`}>
                    {section.title}
                  </h3>

                  <div className="mt-4 space-y-3">
                    {items.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-lg bg-slate-900/70 p-4 text-sm leading-6 text-slate-300"
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

          </div>
        )}
      </div>
    </div>
  );
}

export default JobMatching;
