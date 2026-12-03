import { useState } from "react";

import { UploadCloud, FileText, Sparkles } from "lucide-react";

import API from "../services/api";

function ResumeAnalysis({ onBack, isLight }) {

  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [analysis, setAnalysis] = useState(null);

  const [error, setError] = useState("");

  const [jobDescription, setJobDescription] = useState("");

  const [matchLoading, setMatchLoading] = useState(false);

  const [matchResult, setMatchResult] = useState(null);

  const [matchError, setMatchError] = useState("");

  const [activeView, setActiveView] = useState("workspace");

  const handleUpload = async () => {

    if (!file) {

      setError("Please select a PDF resume first.");

      return;

    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      setLoading(true);

      setError("");

      setAnalysis(null);

      const response = await API.post(

        "/resume/upload",

        formData

      );

      setAnalysis(response.data.analysis);

      setActiveView("resume-results");

        } catch (err) {

      console.error("Resume analysis error:", err);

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

    }finally {

      setLoading(false);

    }

  };

  const handleJobMatch = async () => {

  if (!file) {

    setMatchError("Please upload your resume first.");

    return;

  }

  if (!jobDescription.trim()) {

    setMatchError("Please enter a job description.");

    return;

  }

  const formData = new FormData();

  formData.append("file", file);

  formData.append("job_description", jobDescription);

  try {

    setMatchLoading(true);

    setMatchError("");

    setMatchResult(null);

    const response = await API.post(

      "/resume/match",

      formData

    );

    setMatchResult(response.data.analysis);

    setActiveView("job-results");

  } catch (err) {

    console.error("Job matching error:", err);

    const detail = err.response?.data?.detail;

    if (typeof detail === "string") {

      setMatchError(detail);

    } else if (Array.isArray(detail)) {

      setMatchError(

        detail.map((item) => item.msg || String(item)).join(", ")

      );

    } else if (err.response) {

      setMatchError(`Server error: ${err.response.status}`);

    } else {

      setMatchError("Unable to connect to the backend.");

    }

  } finally {

    setMatchLoading(false);

  }

  };

  return (

    <div className="min-h-screen bg-slate-950 p-6 text-white md:p-10">

      <div className="mx-auto max-w-4xl">

        <div className="mb-8">

          <div className="flex items-center gap-2 text-blue-400">

            <Sparkles size={20} />

            <span className="text-sm font-medium">

              AI-POWERED RESUME REVIEW

            </span>

          </div>

          <div className="flex items-center gap-4">

            <h1 className="text-3xl font-bold">

                Resume Analysis

            </h1>

          </div>

          <p className="mt-2 text-slate-400">

            Upload your resume and get personalized AI feedback.

          </p>

        </div>

        {/* Upload Section */}

        {activeView === "workspace" && (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

          <div className="flex flex-col items-center text-center">

            <UploadCloud size={48} className="text-blue-400" />

            <h2 className="mt-4 text-xl font-semibold">

              Upload your resume

            </h2>

            <p className="mt-2 text-sm text-slate-400">

              Select a PDF file (maximum 5 MB).

            </p>

            <input

              type="file"

              accept=".pdf,application/pdf"

              onChange={(e) => {

                setFile(e.target.files[0]);

                setError("");

                setAnalysis(null);

              }}

              className="mt-6 block w-full max-w-sm text-sm text-slate-400 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-white hover:file:bg-blue-700"

            />

            {file && (

              <div className="mt-4 flex items-center gap-2 text-sm text-emerald-400">

                <FileText size={18} />

                {file.name}

              </div>

            )}

            <button

              onClick={handleUpload}

              disabled={loading}

              className="mt-6 rounded-lg bg-blue-600 px-8 py-3 font-medium hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 !text-white"

            >

              {loading ? "Analyzing Resume..." : "Analyze My Resume"}

            </button>

            {error && (

              <p className="mt-4 text-sm text-red-400">

                {error}

              </p>

            )}

          </div>

        </div>

        )}

        {/* Job Description Matching */}

        {activeView === "workspace" && (

          <div className="mt-8 rounded-2xl border border-purple-500/20 bg-slate-900 p-8">

            <div className="flex items-center gap-3">

                <div className="rounded-lg bg-purple-500/10 p-3">

                  <Sparkles className="text-purple-400" size={25} />

                </div>

            <div>

              <h2 className="text-xl font-semibold text-white">

                Job Description Matching

              </h2>

              <p className="mt-1 text-sm text-slate-400">

                Discover how well your resume matches a job opportunity.

              </p>

            </div>

          </div>

          <div className="mt-6">

            <label className="mb-2 block text-sm font-medium text-slate-300">

              Paste Job Description

            </label>

            <textarea

              value={jobDescription}

              onChange={(e) => {

                setJobDescription(e.target.value);

                setMatchError("");

                setMatchResult(null);

              }}

              placeholder="Paste the job title, responsibilities, required skills and qualifications here..."

              rows={7}

              className="w-full rounded-xl border border-slate-700 bg-slate-950 p-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-purple-500"

            />

            <button

              onClick={handleJobMatch}

              disabled={matchLoading}

              className="mt-5 rounded-lg bg-purple-600 px-6 py-3 font-medium text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"

            >

              {matchLoading ? "Matching Resume..." : "Match My Resume"}

            </button>

            {matchError && (

              <p className="mt-4 text-sm text-red-400">

                {matchError}

              </p>

            )}

          </div>

          </div>

         )}

          {/* Job Matching Results */}

          {activeView === "job-results" && matchResult && (

            <div className="mt-8 space-y-5 border-t border-slate-700 pt-6">

              <div>

                <p className="text-sm font-medium text-purple-300">

                  JOB MATCH SCORE

                </p>

                <div className="mt-3 flex items-end gap-2">

                  <h3 className="text-5xl font-bold text-white">

                    {matchResult.match_percentage}

                  </h3>

                  <span className="mb-1 text-xl text-slate-400">%</span>

                </div>

                <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-700">

                  <div

                    className="h-full rounded-full bg-purple-500 transition-all duration-700"

                    style={{

                      width: `${Math.min(100, Math.max(0, Number(matchResult.match_percentage) || 0))}%`

                    }}

                  />

                </div>

              </div>

              {[

                {

                  key: "matching_skills",

                  title: "Matching Skills",

                  color: "text-emerald-400",

                  bullet: "bg-emerald-400",

                },

                {

                  key: "missing_skills",

                  title: "Skills to Develop",

                  color: "text-orange-400",

                  bullet: "bg-orange-400",

                },

                {

                  key: "strengths",

                  title: "Your Strengths",

                  color: "text-blue-400",

                  bullet: "bg-blue-400",

                },

                {

                  key: "experience_gaps",

                  title: "Experience Gaps",

                  color: "text-red-400",

                  bullet: "bg-red-400",

                },

                {

                  key: "recommendations",

                  title: "Recommendations",

                  color: "text-purple-400",

                  bullet: "bg-purple-400",

                },

              ].map((section) => {

                const items = matchResult[section.key];

                if (!Array.isArray(items) || items.length === 0) {

                  return null;

                }

                return (

                  <div key={section.key}>

                    <h4 className={`font-semibold ${section.color}`}>

                      {section.title}

                    </h4>

                    <div className="mt-3 space-y-2">

                      {items.map((item, index) => (

                        <div

                          key={index}

                          className="flex items-start gap-3 rounded-lg bg-slate-950 p-3"

                        >

                          <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${section.bullet}`} />

                          <p className="text-sm leading-6 text-slate-300">

                            {item}

                          </p>

                        </div>

                      ))}

                    </div>

                  </div>

                );

              })}

              {matchResult.overall_assessment && (

                <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">

                  <h4 className="font-semibold text-purple-300">

                    Overall Assessment

                  </h4>

                  <p className="mt-2 text-sm leading-7 text-slate-300">

                    {matchResult.overall_assessment}

                  </p>

                </div>

              )}

              <button
                onClick={() => setActiveView("workspace")}
                className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-700"
              >
                ← Back to Resume Workspace
              </button>
            </div>
          )}

        {/* Analysis Results */}

        {activeView === "resume-results" && analysis && (

          <div className="mt-8 space-y-6">

          <button

            onClick={() => setActiveView("workspace")}

            className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-300 transition hover:bg-slate-700"

          >

            ← Back to Resume Workspace

          </button>

            {/* Resume Score */}

            <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-950 to-slate-900 p-8">

              <p className="text-sm font-medium text-blue-300">

                YOUR RESUME SCORE

              </p>

              <div className="mt-4 flex items-end gap-3">

                <h2 className="text-6xl font-bold text-white">

                  {analysis.resume_score}

                </h2>

                <span className="mb-2 text-xl text-slate-400">

                  /100

                </span>

              </div>

              <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-700">

                <div

                  className="h-full rounded-full bg-blue-500 transition-all duration-700"

                  style={{

                    width: `${Math.min(100, Math.max(0, Number(analysis.resume_score) || 0))}%`

                  }}

                />

              </div>

              <p className="mt-3 text-sm text-slate-400">

                Your resume has been evaluated by CareerPilot AI.

              </p>

            </div>

            {/* Category-wise Resume Score */}

            {analysis.category_scores && (

              <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <div className="mb-6">

                  <h3 className="text-xl font-bold text-white">

                    Category-wise Resume Score

                  </h3>

                  <p className="mt-1 text-sm text-slate-400">

                    Understand how your resume performs across five important areas.

                  </p>

                </div>

                <div className="space-y-6">

                  {[

                    {

                      key: "technical_skills",

                      title: "Technical Skills",

                      color: "bg-blue-500",

                      textColor: "text-blue-400",

                    },

                    {

                      key: "projects",

                      title: "Projects",

                      color: "bg-purple-500",

                      textColor: "text-purple-400",

                    },

                    {

                      key: "education",

                      title: "Education",

                      color: "bg-emerald-500",

                      textColor: "text-emerald-400",

                    },

                    {

                      key: "experience",

                      title: "Experience & Internships",

                      color: "bg-orange-500",

                      textColor: "text-orange-400",

                    },

                    {

                      key: "resume_structure",

                      title: "Resume Structure & ATS",

                      color: "bg-cyan-500",

                      textColor: "text-cyan-400",

                    },

                  ].map((category) => {

                    const result = analysis.category_scores[category.key];

                    if (!result) return null;

                    const score = Number(result.score) || 0;

                    const maxScore = Number(result.max_score) || 0;

                    const percentage =

                      maxScore > 0

                        ? Math.min(100, Math.max(0, (score / maxScore) * 100))

                        : 0;

                    return (

                      <div key={category.key}>

                        <div className="mb-2 flex items-center justify-between gap-3">

                          <h4 className="font-medium text-slate-200">

                            {category.title}

                          </h4>

                          <span className={`font-semibold ${category.textColor}`}>

                            {score}/{maxScore}

                          </span>

                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-700">

                          <div

                            className={`h-full rounded-full ${category.color} transition-all duration-700`}

                            style={{ width: `${percentage}%` }}

                          />

                        </div>

                        {result.feedback && (

                          <p className="mt-2 text-sm leading-6 text-slate-400">

                            {result.feedback}

                          </p>

                        )}

                      </div>

                    );

                  })}

                </div>

              </div>

            )}

            {/* Analysis Categories */}

            {[

              {

                key: "strengths",

                title: "Your Strengths",

                description: "What your resume does well",

                color: "text-emerald-400",

                border: "border-emerald-500/20",

                background: "bg-emerald-500/5",

                bullet: "bg-emerald-400",

              },

              {

                key: "weaknesses",

                title: "Areas to Improve",

                description: "Things that could make your resume stronger",

                color: "text-red-400",

                border: "border-red-500/20",

                background: "bg-red-500/5",

                bullet: "bg-red-400",

              },

              {

                key: "technical_skills",

                title: "Technical Skills Detected",

                description: "Skills identified in your resume",

                color: "text-blue-400",

                border: "border-blue-500/20",

                background: "bg-blue-500/5",

                bullet: "bg-blue-400",

              },

              {

                key: "missing_skills",

                title: "Missing Skills",

                description: "Skills you could consider developing",

                color: "text-orange-400",

                border: "border-orange-500/20",

                background: "bg-orange-500/5",

                bullet: "bg-orange-400",

              },

              {

                key: "project_feedback",

                title: "Project Feedback",

                description: "How to improve your project descriptions",

                color: "text-purple-400",

                border: "border-purple-500/20",

                background: "bg-purple-500/5",

                bullet: "bg-purple-400",

              },

              {

                key: "recommendations",

                title: "AI Recommendations",

                description: "Your next steps towards a stronger resume",

                color: "text-cyan-400",

                border: "border-cyan-500/20",

                background: "bg-cyan-500/5",

                bullet: "bg-cyan-400",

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

                  <p className="mt-1 text-sm text-slate-400">

                    {section.description}

                  </p>

                  <div className="mt-5 space-y-3">

                    {items.map((item, index) => (

                      <div

                        key={index}

                        className="flex items-start gap-3 rounded-lg bg-slate-900/70 p-4"

                      >

                        <span

                          className={`mt-2 h-2 w-2 shrink-0 rounded-full ${section.bullet}`}

                        />

                        <p className="text-sm leading-6 text-slate-300">

                          {item.split(/(\*\*.*?\*\*)/g).map((part, i) =>

                            part.startsWith("**") && part.endsWith("**") ? (

                              <strong key={i} className="font-semibold text-white">

                                {part.slice(2, -2)}

                              </strong>

                            ) : (

                              part

                            )

                          )}

                        </p>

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

export default ResumeAnalysis;
