import { useEffect, useState } from "react";
import API from "../services/api";


const ScoreChart = ({ data, color, title }) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-slate-400">
        No performance history yet
      </div>
    );
  }

  const width = 500;
  const height = 180;
  const padding = 25;

  const points = data.map((item, index) => {
    const x =
      data.length === 1
        ? width / 2
        : padding + (index / (data.length - 1)) * (width - padding * 2);

    const y =
      height -
      padding -
      (item.score / 100) * (height - padding * 2);

    return { x, y, score: item.score, date: item.date };
  });

  const line = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <div className="mt-4">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
      >
        {[25, 50, 75, 100].map((value) => {
          const y =
            height -
            padding -
            (value / 100) * (height - padding * 2);

          return (
            <g key={value}>
              <line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="currentColor"
                opacity="0.1"
                strokeDasharray="4 4"
              />

              <text
                x="5"
                y={y + 4}
                fontSize="10"
                fill="currentColor"
                opacity="0.5"
              >
                {value}
              </text>
            </g>
          );
        })}

        <polyline
          points={line}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="5"
            fill={color}
            stroke="white"
            strokeWidth="2"
          />
        ))}
      </svg>

      <div className="mt-2 flex justify-between text-xs text-slate-400">
        <span>{data[0]?.date}</span>
        <span>{data[data.length - 1]?.date}</span>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, subtitle, color }) => (
  <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5">
    <p className="text-sm text-slate-400">{title}</p>

    <h3 className={`mt-2 text-3xl font-bold ${color}`}>
      {value}
    </h3>

    <p className="mt-2 text-sm text-slate-400">{subtitle}</p>
  </div>
);

function Progress({ onBack }) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await API.get("/dashboard/progress");
        setProgress(response.data);
      } catch (err) {
        console.error("Progress loading error:", err);
        setError("Unable to load your progress. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          <p className="text-slate-400">Loading your progress...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
        <div className="text-center">
          <p className="text-red-400">{error}</p>

          <button
            onClick={() => window.location.reload()}
            className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const { resume, jobs, interviews } = progress;

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-400">
            CAREER ANALYTICS
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            My Progress
          </h1>

          <p className="mt-2 text-slate-400">
            Track your growth across resumes, job matching, and interviews.
          </p>
        </div>

        {/* Resume Statistics */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              📄
            </div>

            <div>
              <h2 className="text-xl font-semibold">Resume Performance</h2>
              <p className="text-sm text-slate-400">
                Track your resume improvements
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Total Analyses"
              value={resume.total_analyses}
              subtitle="Resumes analyzed"
              color="text-blue-400"
            />

            <StatCard
              title="Average Score"
              value={`${resume.average_score}%`}
              subtitle="Across all analyses"
              color="text-blue-400"
            />

            <StatCard
              title="Latest Score"
              value={`${resume.latest_score}%`}
              subtitle="Most recent resume"
              color="text-blue-400"
            />
          </div>

          <div className="mt-5 rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5">
            <h3 className="font-semibold">Resume Score History</h3>

            <ScoreChart
              data={resume.history}
              color="#60a5fa"
              title="Resume"
            />
          </div>
        </section>

        {/* Job Matching */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-purple-500/10 p-3 text-purple-400">
              💼
            </div>

            <div>
              <h2 className="text-xl font-semibold">Job Matching</h2>
              <p className="text-sm text-slate-400">
                See how well your resume matches opportunities
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Jobs Analyzed"
              value={jobs.total_matches}
              subtitle="Job descriptions matched"
              color="text-purple-400"
            />

            <StatCard
              title="Average Match"
              value={`${jobs.average_score}%`}
              subtitle="Across all job matches"
              color="text-purple-400"
            />

            <StatCard
              title="Best Match"
              value={`${jobs.best_match}%`}
              subtitle="Your strongest match"
              color="text-purple-400"
            />
          </div>

          <div className="mt-5 rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5">
            <h3 className="font-semibold">Job Match History</h3>

            <ScoreChart
              data={jobs.history}
              color="#c084fc"
              title="Job Matching"
            />
          </div>
        </section>

        {/* Interview Performance */}
        <section>
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-xl bg-green-500/10 p-3 text-green-400">
              🎤
            </div>

            <div>
              <h2 className="text-xl font-semibold">Interview Performance</h2>
              <p className="text-sm text-slate-400">
                Monitor your interview preparation progress
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard
              title="Completed Interviews"
              value={interviews.total_completed}
              subtitle="Successfully evaluated"
              color="text-green-400"
            />

            <StatCard
              title="Average Score"
              value={`${interviews.average_score}%`}
              subtitle="Across completed interviews"
              color="text-green-400"
            />

            <StatCard
              title="Best Score"
              value={`${interviews.best_score}%`}
              subtitle="Your highest performance"
              color="text-green-400"
            />
          </div>

          <div className="mt-5 rounded-2xl border border-slate-700/50 bg-slate-800/50 p-5">
            <h3 className="font-semibold">Interview Score History</h3>

            <ScoreChart
              data={interviews.history}
              color="#4ade80"
              title="Interview"
            />
          </div>
        </section>

      </div>
    </div>
  );
}

export default Progress;