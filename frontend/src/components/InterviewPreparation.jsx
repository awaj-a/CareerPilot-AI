import { useState } from "react";
import API from "../services/api";

function InterviewPreparation({ onBack }) {
  const [targetRole, setTargetRole] = useState("");
  const handleGenerateInterview = async () => {
    setLoading(true);
    setError("");

    try {
        const response = await API.post("/interview/generate", {
        target_role: targetRole,
        difficulty: difficulty,
        });

        setSessionId(response.data.session_id);
        setQuestions(response.data.questions);
        setAnswers(new Array(response.data.questions.length).fill(""));
    } catch (error) {
        console.error("Interview generation failed:", error);

        setError(
        error.response?.data?.detail ||
        "Unable to generate questions. Please try again."
        );
    } finally {
        setLoading(false);
    }
};

const handleSubmitInterview = async () => {
  if (answers.some((answer) => !answer.trim())) {
    setError("Please answer all five questions before submitting.");
    return;
  }

  setLoading(true);
  setError("");

  try {
    const response = await API.post(
      `/interview/submit/${sessionId}`,
      { answers }
    );
    console.log("Interview evaluation:", response.data);

    setEvaluation(response.data.feedback);
  } catch (error) {
    console.error("Interview submission failed:", error);

    setError(
      error.response?.data?.detail ||
      "Unable to evaluate your answers. Please try again."
    );
  } finally {
    setLoading(false);
  }
};

  const [difficulty, setDifficulty] = useState("Beginner");
  const [questions, setQuestions] = useState([]);
  const [sessionId, setSessionId] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [evaluation, setEvaluation] = useState(null);
  const [error, setError] = useState("");

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto max-w-4xl">

            <div className="mb-10">
                <h1 className="text-3xl font-bold">
                Interview Preparation
                </h1>

                <p className="mt-2 text-slate-400">
                Practice interviews with your AI-powered career coach.
                </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">

                <h2 className="text-xl font-semibold">
                Configure Your Interview
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                Select your target role and difficulty level to generate
                personalized interview questions.
                </p>

                <div className="mt-8">
                <label className="mb-2 block text-sm font-medium">
                    Target Job Role
                </label>

                <select
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
                >
                    <option value="">Select a role</option>
                    <option value="AI/ML Engineer">AI/ML Engineer</option>
                    <option value="Python Developer">Python Developer</option>
                    <option value="Frontend Developer">Frontend Developer</option>
                    <option value="Full Stack Developer">Full Stack Developer</option>
                    <option value="Data Analyst">Data Analyst</option>
                    <option value="Data Scientist">Data Scientist</option>
                    <option value="Backend Developer">Backend Developer</option>
                </select>
                </div>

                <div className="mt-6">
                <label className="mb-3 block text-sm font-medium">
                    Difficulty Level
                </label>

                <div className="grid grid-cols-3 gap-3">
                    {["Beginner", "Intermediate", "Advanced"].map((level) => (
                    <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        className={`rounded-lg border px-3 py-3 text-sm transition ${
                        difficulty === level
                            ? "border-blue-500 bg-blue-500/10 text-blue-400"
                            : "border-slate-700 bg-slate-800 text-slate-300 hover:border-slate-500"
                        }`}
                    >
                        {level}
                    </button>
                    ))}
                </div>
                </div>

                {error && (
                <p className="mt-5 text-sm text-red-400">{error}</p>
                )}

                <button
                onClick={handleGenerateInterview}
                disabled={!targetRole || loading}
                className="mt-8 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 !text-white"
                >
                {loading ? "Generating Questions..." : "Generate Interview Questions"}
                </button>

            </div>
            {questions.length > 0 && (
                <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-8">

                    <div className="mb-6">
                    <h2 className="text-xl font-semibold">
                        Your Interview Questions
                    </h2>
                    <p className="mt-2 text-sm text-slate-400">
                        Answer each question carefully. Your responses will be evaluated by AI.
                    </p>
                    </div>

                    <div className="space-y-6">
                    {questions.map((question, index) => (
                        <div
                        key={index}
                        className="rounded-xl border border-slate-700 bg-slate-800/60 p-5"
                        >
                        <p className="mb-4 text-sm font-semibold text-blue-400">
                            Question {index + 1} of {questions.length}
                        </p>

                        <h3 className="mb-4 font-medium leading-7">
                            {question}
                        </h3>

                        <textarea
                            rows={4}
                            placeholder="Type your answer here..."
                            value={answers[index] || ""}
                            onChange={(e) => {
                            const updatedAnswers = [...answers];
                            updatedAnswers[index] = e.target.value;
                            setAnswers(updatedAnswers);
                            }}
                            className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 p-4 text-sm text-white outline-none focus:border-blue-500"
                        />
                        </div>
                    ))}
                    </div>

                    <button
                        onClick={handleSubmitInterview}
                        disabled={loading}
                        className="mt-8 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Evaluating Answers..." : "Submit for AI Evaluation"}
                    </button>

                </div>
                )}

            {evaluation && (
                <div className="mt-8 space-y-6">

                    {/* Overall Score */}
                    <div className="rounded-2xl border border-blue-500/30 bg-slate-900 p-8 text-center">
                    <h2 className="text-2xl font-bold">
                        Interview Results
                    </h2>

                    <p className="mt-4 text-5xl font-bold text-blue-400">
                        {evaluation.overall_score}/100
                    </p>

                    <p className="mt-4 text-slate-300">
                        {evaluation.overall_feedback}
                    </p>
                    </div>

                    {/* Strengths */}
                    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
                    <h3 className="mb-4 text-xl font-bold text-green-400">
                        Your Strengths
                    </h3>

                    {evaluation.strengths?.map((item, index) => (
                        <p key={index} className="mb-2 text-slate-300">
                        ✓ {item}
                        </p>
                    ))}
                    </div>

                    {/* Areas to Improve */}
                    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
                    <h3 className="mb-4 text-xl font-bold text-yellow-400">
                        Areas to Improve
                    </h3>

                    {evaluation.areas_to_improve?.map((item, index) => (
                        <p key={index} className="mb-2 text-slate-300">
                        • {item}
                        </p>
                    ))}
                    </div>

                    {/* Question-wise Evaluation */}
                    <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
                    <h3 className="mb-6 text-xl font-bold">
                        Question-wise Performance
                    </h3>

                    {evaluation.results?.map((result, index) => (
                        <div
                        key={index}
                        className="mb-6 rounded-xl border border-slate-700 p-5"
                        >
                        <div className="mb-3 flex items-center justify-between gap-3">
                            <h4 className="font-semibold">
                                Question {index + 1}
                            </h4>
                            <div className="flex items-center gap-3">
                                <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-700">
                                <div
                                    className={`h-full rounded-full ${
                                    result.score >= 80
                                        ? "bg-green-500"
                                        : result.score >= 60
                                        ? "bg-yellow-500"
                                        : "bg-red-500"
                                    }`}
                                    style={{ width: `${result.score}%` }}
                                />
                                </div>

                                <span className="font-bold text-blue-400">
                                {result.score}/100
                                </span>
                            </div>
                                <div className="mt-2 h-2 w-32 overflow-hidden rounded-full bg-slate-700">
                                    <div
                                        className={`h-full rounded-full ${
                                            result.score >= 80
                                                ? "bg-green-500"
                                                : result.score >= 60
                                                ? "bg-yellow-500"
                                                : "bg-red-500"
                                        }`}
                                        style={{ width: `${result.score}%` }}
                                    />
                                </div>
                        </div>

                        <p className="mb-4 text-slate-300">
                            {result.question}
                        </p>

                        <p className="mb-3 text-sm text-slate-400">
                            Your feedback
                        </p>

                        <p className="mb-4 text-slate-300">
                            {result.feedback}
                        </p>

                        <p className="mb-2 font-semibold text-green-400">
                            Ideal Answer
                        </p>

                        <p className="mb-4 text-slate-300">
                            {result.ideal_answer}
                        </p>

                        {result.improvement_tips?.length > 0 && (
                            <>
                            <p className="mb-2 font-semibold text-yellow-400">
                                Improvement Tips
                            </p>

                            {result.improvement_tips.map((tip, i) => (
                                <p key={i} className="mb-2 text-slate-300">
                                • {tip}
                                </p>
                            ))}
                            </>
                        )}
                        </div>
                    ))}
                                        </div>

                    {/* Result Actions */}
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <button
                            onClick={() => {
                                setEvaluation(null);
                                setQuestions([]);
                                setAnswers([]);
                                setSessionId(null);
                                setError("");
                            }}
                            className="flex-1 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            Practice Again
                        </button>

                    </div>

                </div>
            )}
        </div>
    </div>
    );
}

export default InterviewPreparation;