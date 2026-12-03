
import { useState, useEffect } from "react";

import {
  LayoutDashboard,
  FileText,
  BriefcaseBusiness,
  MessageSquare,
  TrendingUp,
  Settings,
  Bell,
  UserRound,
  ArrowUpRight,
  Sparkles,
  LogOut,
  Sun,
  Moon
} from "lucide-react";
import API from "../services/api";

const features = [
  {
    title: "Resume Analysis",
    page: "resume",
    description:
      "Upload your resume and get AI-powered feedback and improvement suggestions.",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    title: "Job Matching",
    page: "job-matching",
    description:
      "Discover job opportunities that match your skills and career interests.",
    icon: BriefcaseBusiness,
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    title: "Interview Preparation",
    page: "interview-prep",
    description:
      "Practice interview questions and improve your confidence with AI.",
    icon: MessageSquare,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Skill Progress",
    page: "progress",
    description:
      "Identify skill gaps and track your learning and career development.",
    icon: TrendingUp,
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
];

// Get initials using only the first and last names
function getInitials(fullName = "") {
  const names = fullName.trim().split(/\s+/).filter(Boolean);

  if (names.length === 0) return "U";

  if (names.length === 1) {
    return names[0][0].toUpperCase();
  }

  return (
    names[0][0] + names[names.length - 1][0]
  ).toUpperCase();
}

function Dashboard({
  profile,
  onNavigate,
  onLogout,
  onProfileUpdate,
  isLight,
  toggleTheme,
}) {

  
  const [stats, setStats] = useState({
  resume_analyses: 0,
  average_resume_score: 0,
  jobs_matched: 0,
  best_job_match: 0,
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [readiness, setReadiness] = useState({
  overall_readiness: null,
  resume_score: 0,
  job_match_score: 0,
  skills_coverage: 0,
  has_resume: false,
  has_job_match: false,
  });

  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [showNotifications, setShowNotifications] = useState(false);
  const [readNotifications, setReadNotifications] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("careerpilot_read_notifications") || "[]"
    );
  } catch {
    return [];
  }
});

  const [profileForm, setProfileForm] = useState({
    full_name: profile.full_name || "",
    college: profile.college || "",
    degree: profile.degree || "",
    current_year: profile.current_year || "",
    skills: profile.skills || [],
  });

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileError, setProfileError] = useState("");

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    setProfileError("");

    try {
      const response = await API.put("/users/me", profileForm);

      onProfileUpdate(response.data);
      setIsEditingProfile(false);

    } catch (error) {
      console.error("Profile update failed:", error);

      setProfileError(
        error.response?.data?.detail || "Failed to update profile. Please try again."
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleActivityClick = async (activity) => {
  try {
    const endpoint =
      activity.type === "resume"
        ? `/resume/analysis/${activity.id}`
        : `/resume/job-match/${activity.id}`;

    const response = await API.get(endpoint);

    setSelectedActivity({
      ...response.data,
      type: activity.type,
    });
  } catch (error) {
    console.error("Unable to load saved activity:", error);
    alert("Unable to open this saved result. Please try again.");
  }
};

const handleNotificationClick = (activity) => {
  const notificationId = `${activity.type}-${activity.id}`;

  setReadNotifications((previous) => {
    const updated = [...new Set([...previous, notificationId])];

    localStorage.setItem(
      "careerpilot_read_notifications",
      JSON.stringify(updated)
    );

    return updated;
  });

  setShowNotifications(false);
  handleActivityClick(activity);
};


  useEffect(() => {
  const fetchStats = async () => {
    try {
      const response = await API.get("/dashboard/stats");
      setStats(response.data);
      const activityResponse = await API.get("/dashboard/recent-activity");
      setRecentActivity(activityResponse.data); 
      const readinessResponse = await API.get("/dashboard/career-readiness");
      setReadiness(readinessResponse.data);
    } catch (error) {
      console.error("Dashboard stats error:", error);
    }
  };

  fetchStats();
  }, []);

  const initials = getInitials(profile.full_name);

  const sidebarBg = isLight
    ? "bg-white border-slate-200"
    : "bg-slate-900 border-slate-800";

  const pageBg = isLight
    ? "bg-slate-100 text-slate-900"
    : "bg-slate-950 text-white";

  const cardStyle = isLight
    ? "bg-white border-slate-200"
    : "bg-slate-900 border-slate-800";

  const mutedText = isLight
    ? "text-slate-600"
    : "text-slate-400";

  const hoverStyle = isLight
    ? "hover:bg-slate-100 hover:text-slate-900"
    : "hover:bg-slate-800 hover:text-white";

  return (
    // Entire page does not scroll
    <div className={`flex h-screen overflow-hidden ${pageBg}`}>

      {showNotifications && (
        <div
          className={`fixed right-6 top-20 z-50 w-80 max-w-[90vw] rounded-xl border p-5 shadow-xl ${
            isLight
              ? "bg-white text-slate-900 border-slate-200"
              : "bg-slate-900 text-white border-slate-700"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold">Notifications</h3>

            <button
              onClick={() => setShowNotifications(false)}
              className="text-sm text-slate-500 hover:text-slate-900"
            >
              Close
            </button>
          </div>

          {recentActivity.length === 0 ? (
            <p className="text-sm text-slate-500">
              No notifications yet.
            </p>
          ) : (
            <div className="space-y-3">
              {recentActivity.slice(0, 5).map((activity) => {
                const notificationId = `${activity.type}-${activity.id}`;
                const isRead = readNotifications.includes(notificationId);

                  return (
                    <button
                      key={notificationId}
                      onClick={() => handleNotificationClick(activity)}
                      className={`w-full rounded-lg border p-3 text-left transition ${
                        isLight
                          ? "bg-slate-50 border-slate-200 hover:bg-slate-100"
                          : "bg-slate-800 border-slate-700 hover:bg-slate-700"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <p className={`text-sm ${isRead ? "font-normal" : "font-bold"}`}>
                            {activity.type === "resume"
                              ? "Resume analysis completed"
                              : "Job match completed"}
                          </p>

                          <p className={`mt-1 text-xs ${mutedText}`}>
                            {new Date(activity.created_at).toLocaleString()}
                          </p>
                        </div>

                        {!isRead && (
                          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
                        )}
                      </div>
                    </button>
                  );
                })}
                            </div>
                          )}
                        </div>
                      )}

                      {selectedActivity && (
                      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
                        <div className={`max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-6 ${
                          isLight ? "bg-white text-slate-900" : "bg-slate-900 text-white"
                        }`}>
                          <div className="mb-6 flex items-center justify-between">
                            <div>
                              <h2 className="text-xl font-bold">
                                {selectedActivity.type === "resume"
                                  ? "Resume Analysis"
                                  : "Job Match Results"}
                              </h2>
                              <p className={`mt-1 text-sm ${mutedText}`}>
                                {selectedActivity.filename}
                              </p>
                            </div>

                            <button
                              onClick={() => setSelectedActivity(null)}
                              className="rounded-lg px-3 py-2 text-xl hover:bg-slate-500/20"
                            >
                              ✕
                            </button>
                          </div>

                          <div className="mb-6 rounded-xl bg-blue-500/10 p-4">
                            <p className="text-sm text-blue-400">
                              {selectedActivity.type === "resume"
                                ? "Resume Score"
                                : "Job Match Score"}
                            </p>
                            <p className="text-3xl font-bold text-blue-500">
                              {selectedActivity.type === "resume"
                                ? selectedActivity.resume_score
                                : selectedActivity.match_percentage}
                              /100
                            </p>
                          </div>

                          <div className="space-y-5">
                            {Object.entries(selectedActivity.analysis || {}).map(([key, value]) => (
                              <div key={key}>
                                <h3 className="mb-2 font-semibold capitalize">
                                  {key.replaceAll("_", " ")}
                                </h3>

                                {Array.isArray(value) ? (
                                  <ul className="list-disc space-y-1 pl-5 text-sm">
                                    {value.map((item, index) => (
                                      <li key={index}>{String(item).replace(/\*\*/g, "")}</li>
                                    ))}
                                  </ul>
                                ) : typeof value === "object" && value !== null ? (
                                  <div className="space-y-1 text-sm">
                                    {Object.entries(value).map(([subKey, subValue]) => (
                                      <p key={subKey}>
                                        <span className="font-medium capitalize">
                                          {subKey.replaceAll("_", " ")}:
                                        </span>{" "}
                                        {String(subValue)}
                                      </p>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-sm">{String(value)}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                )}

      {/* LEFT SIDEBAR - independent scrollbar */}
      <aside
        className={`hidden md:flex h-screen w-64 shrink-0 flex-col overflow-y-auto overscroll-contain border-r p-6 ${sidebarBg}`}
      >

        <h1 className="text-2xl font-bold text-blue-500">
          CareerPilot AI
        </h1>

        <p className={`mt-1 text-xs ${mutedText}`}>
          Your career companion
        </p>

        {/* Navigation */}
        <nav className="mt-10 space-y-3">

          <div className="flex items-center gap-3 rounded-lg bg-blue-600/20 px-4 py-3 text-blue-500">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </div>

          <button
            onClick={() => onNavigate("resume")}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${mutedText} ${hoverStyle}`}
          >
            <FileText size={20} />
            <span>Resume Analysis</span>
          </button>

          <button
            onClick={() => onNavigate("job-matching")}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left ${mutedText} ${hoverStyle}`}
          >
            <BriefcaseBusiness size={20} />
            <span>Job Matching</span>
          </button>

          <button
            onClick={() => onNavigate("interview-prep")}
            className={`flex items-center gap-3 px-4 py-3 w-full ${mutedText} hover:bg-white/5 rounded-lg transition`}
          >
            <MessageSquare size={20} />
            <span>Interview Prep</span>
          </button>

          <button
            onClick={() => onNavigate("progress")}
            className={`flex items-center gap-3 px-4 py-3 w-full ${mutedText} hover:bg-white/5 rounded-lg transition`}
          >
            <TrendingUp size={20} />
            <span>My Progress</span>
          </button>

        </nav>

        {/* Bottom sidebar controls */}
        <div className={`mt-auto border-t pt-5 space-y-2 ${
          isLight ? "border-slate-200" : "border-slate-800"
        }`}>

          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 ${mutedText} ${hoverStyle}`}
          >
            <Bell size={20} />

            <span className="flex-1 text-left">Notifications</span>

            {recentActivity.filter(
              (activity) =>
                !readNotifications.includes(`${activity.type}-${activity.id}`)
            ).length > 0 && (
              <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-semibold !text-white">
                {recentActivity.filter(
                  (activity) =>
                    !readNotifications.includes(`${activity.type}-${activity.id}`)
                ).length}
              </span>
            )}
          </button>

          <button
            onClick={() => onNavigate("profile")}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 ${mutedText} ${hoverStyle}`}
          >
            <UserRound size={20} />
            <span>My Profile</span>
          </button>

          <button
            onClick={() => onNavigate("settings")}
            className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 ${mutedText} ${hoverStyle}`}
          >
            <Settings size={20} />
            <span>Settings</span>
          </button>

          <button
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-500 transition hover:bg-red-500/10"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>

        </div>

      </aside>

      {/* RIGHT CONTENT - independent scrollbar */}
      <main className="h-screen min-w-0 flex-1 overflow-y-auto overscroll-contain p-6 md:p-10">

        {/* Header */}
        <div className="flex items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold">
              Dashboard
            </h2>

            <p className={`mt-1 text-sm ${mutedText}`}>
              Your personal career workspace
            </p>
          </div>

          {/* Theme switch and personalised avatar */}
          <div className="flex shrink-0 items-center gap-3">

            <button
              onClick={toggleTheme}
              title={isLight ? "Switch to dark theme" : "Switch to light theme"}
              aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
              className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${
                isLight
                  ? "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                  : "border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800"
              }`}
            >
              {isLight ? <Moon size={18} /> : <Sun size={18} />}
              <span>{isLight ? "Dark" : "Light"}</span>
            </button>

            <div
              title={profile.full_name}
              aria-label={`Profile: ${profile.full_name}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-bold !text-white shadow-lg"
            >
              {initials}
            </div>

          </div>

        </div>

        {/* Welcome Section */}
        <section
          className={`mt-8 rounded-2xl border p-8 ${
            isLight
              ? "border-blue-200 bg-gradient-to-r from-blue-100 to-slate-50"
              : "border-blue-500/20 bg-gradient-to-r from-blue-950 to-slate-900"
          }`}
        >

          <div className="flex items-center gap-2 text-blue-500">
            <Sparkles size={20} />

            <span className="text-sm font-medium">
              YOUR CAREER JOURNEY STARTS HERE
            </span>
          </div>

          <h1 className={`mt-4 text-3xl font-bold ${
            isLight ? "text-slate-900" : "text-white"
          }`}>
            Welcome back, {profile.full_name}!
          </h1>

          <p className={`mt-3 max-w-xl ${
            isLight ? "text-slate-600" : "text-slate-400"
          }`}>
            Here's your career dashboard. Track your progress and take
            the next step towards your placement goals.
          </p>

        </section>


        {/* Dashboard Statistics */}
        <section className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          {[
            {
              title: "Resume Analyses",
              value: stats.resume_analyses,
              suffix: "",
              color: "text-blue-400",
              icon: FileText,
            },
            {
              title: "Average Resume Score",
              value: stats.average_resume_score,
              suffix: "/100",
              color: "text-emerald-400",
              icon: TrendingUp,
            },
            {
              title: "Jobs Matched",
              value: stats.jobs_matched,
              suffix: "",
              color: "text-purple-400",
              icon: BriefcaseBusiness,
            },
            {
              title: "Best Job Match",
              value: stats.best_job_match,
              suffix: "%",
              color: "text-orange-400",
              icon: Sparkles,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <button
                type="button"
                key={stat.title}
                onClick={() =>
                  onNavigate(
                    stat.title === "Resume Analyses" ||
                    stat.title === "Average Resume Score"
                      ? "resume"
                      : "job-matching"
                  )
                }
                className={`w-full text-left rounded-xl border p-5 transition hover:border-blue-500/50 ${cardStyle}`}
              >
                <div className="flex items-center justify-between">
                  <p className={`text-sm ${mutedText}`}>
                    {stat.title}
                  </p>
                  <Icon size={21} className={stat.color} />
                </div>

                <h3 className="mt-4 text-3xl font-bold">
                  {stat.value}{stat.suffix}
                </h3>
              </button>
            );
          })}

        </section>


        {/* Profile Overview */}
        <section className={`mt-8 rounded-xl border p-6 ${cardStyle}`}>

          <div className="flex items-center justify-between">

            <h2 className="text-xl font-semibold">
              My Profile Overview
            </h2>

          </div>

          {isEditingProfile && (
            <div className={`mt-6 rounded-xl border p-5 ${cardStyle}`}>
              <h3 className="mb-5 text-lg font-semibold">Edit Your Details</h3>

              {[
                { label: "Full Name", field: "full_name" },
                { label: "College", field: "college" },
                { label: "Degree", field: "degree" },
                { label: "Current Year", field: "current_year" },
              ].map((item) => (
                <div key={item.field} className="mb-4">
                  <label className={`mb-2 block text-sm ${mutedText}`}>
                    {item.label}
                  </label>

                  <input
                    type="text"
                    value={profileForm[item.field]}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        [item.field]: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border bg-transparent px-4 py-2 outline-none focus:border-blue-500"
                  />
                </div>
              ))}

              <div className="mb-5">
                <label className={`mb-2 block text-sm ${mutedText}`}>
                  Skills (comma separated)
                </label>

                <input
                  type="text"
                  value={profileForm.skills.join(", ")}
                  onChange={(e) =>
                    setProfileForm({
                      ...profileForm,
                      skills: e.target.value.split(",").map((skill) => skill.trim()).filter(Boolean),
                    })
                  }
                  className="w-full rounded-lg border bg-transparent px-4 py-2 outline-none focus:border-blue-500"
                />
              </div>

              {profileError && (
                <p className="mb-4 text-sm text-red-500">{profileError}</p>
              )}

              <div className="flex gap-3">
                <button
                  onClick={handleSaveProfile}
                  disabled={savingProfile}
                  className="rounded-lg bg-blue-600 px-5 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {savingProfile ? "Saving..." : "Save Changes"}
                </button>

                <button
                  onClick={() => setIsEditingProfile(false)}
                  className="rounded-lg border px-5 py-2 text-sm"
                >
                  Cancel
                </button>
              </div>
            </div>
)}

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            <div>
              <p className={`text-sm ${mutedText}`}>College</p>
              <p className="mt-1 font-medium">{profile.college}</p>
            </div>

            <div>
              <p className={`text-sm ${mutedText}`}>Degree</p>
              <p className="mt-1 font-medium">{profile.degree}</p>
            </div>

            <div>
              <p className={`text-sm ${mutedText}`}>Current Year</p>
              <p className="mt-1 font-medium">{profile.current_year}</p>
            </div>

          </div>

          <div className="mt-6">

            <p className={`text-sm ${mutedText}`}>
              My Skills
            </p>

            <div className="mt-3 flex flex-wrap gap-2">

              {(profile.skills || []).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-sm text-blue-500"
                >
                  {skill}
                </span>
              ))}

            </div>

          </div>

        </section>


        {/* Recent Activity */}
        <section className={`mt-10 rounded-xl border p-6 ${cardStyle}`}>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Recent Activity</h2>
              <p className={`mt-1 text-sm ${mutedText}`}>
                Your latest resume analyses and job matches.
              </p>
            </div>
            <TrendingUp className="text-blue-500" size={22} />
          </div>

          <div className="mt-6 space-y-4">
            {recentActivity.length === 0 ? (
              <p className={`text-sm ${mutedText}`}>
                No activity yet. Start by analysing your resume!
              </p>
            ) : (
              recentActivity.map((activity) => (
                <button
                  key={`${activity.type}-${activity.id}`}
                  type="button"
                  onClick={() => handleActivityClick(activity)}
                  className={`flex w-full items-center justify-between gap-4 rounded-lg p-4 text-left transition hover:ring-1 hover:ring-blue-500/50 ${
                    isLight ? "bg-slate-100" : "bg-slate-800/60"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className={`rounded-lg p-3 ${
                      activity.type === "resume"
                        ? "bg-blue-500/10 text-blue-400"
                        : "bg-purple-500/10 text-purple-400"
                    }`}>
                      {activity.type === "resume" ? (
                        <FileText size={20} />
                      ) : (
                        <BriefcaseBusiness size={20} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="font-medium">
                        {activity.type === "resume"
                          ? "Resume Analysed"
                          : "Job Match Completed"}
                      </p>
                      <p className={`truncate text-sm ${mutedText}`}>
                        {activity.filename}
                      </p>
                      <p className={`mt-1 text-xs ${mutedText}`}>
                        {new Date(activity.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-semibold text-blue-500">
                    {activity.score}{activity.type === "job_match" ? "%" : "/100"}
                  </span>
                </button>
              ))
            )}
          </div>
        </section>

        
        {/* Career Readiness */}
        <section className={`mt-10 rounded-xl border p-6 ${cardStyle}`}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Career Readiness</h2>
              <p className={`mt-1 text-sm ${mutedText}`}>
                Track your progress towards placement readiness.
              </p>
            </div>
            <TrendingUp className="text-blue-500" size={24} />
          </div>

          {readiness.overall_readiness === null ? (
            <p className={`mt-6 text-sm ${mutedText}`}>
              Complete a resume analysis and job match to calculate your readiness.
            </p>
          ) : (
            <>
              <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
                <div>
                  <p className={`text-sm ${mutedText}`}>Overall Readiness</p>
                  <h3 className="mt-1 text-4xl font-bold text-blue-500">
                    {readiness.overall_readiness}%
                  </h3>
                </div>

                <p className={`text-sm ${mutedText}`}>
                  Based on your saved resume and job matching results
                </p>
              </div>

              <div className={`mt-4 h-3 overflow-hidden rounded-full ${
                isLight ? "bg-slate-200" : "bg-slate-800"
              }`}>
                <div
                  className="h-full rounded-full bg-blue-500 transition-all"
                  style={{ width: `${readiness.overall_readiness}%` }}
                />
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  { title: "Resume Quality", value: readiness.resume_score },
                  { title: "Job Match", value: readiness.job_match_score },
                  { title: "Skills Coverage", value: readiness.skills_coverage },
                ].map((item) => (
                  <div key={item.title}>
                    <div className="flex justify-between gap-2">
                      <p className={`text-sm ${mutedText}`}>{item.title}</p>
                      <p className="text-sm font-semibold">{item.value}%</p>
                    </div>

                    <div className={`mt-2 h-2 rounded-full ${
                      isLight ? "bg-slate-200" : "bg-slate-800"
                    }`}>
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${Math.min(item.value, 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>


        {/* Feature Cards */}
        <section className="mt-10">

          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              Explore Your Career Tools
            </h2>

            <p className={`mt-1 text-sm ${mutedText}`}>
              Everything you need to become placement-ready.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <button
                  type="button"
                  key={feature.title}
                  onClick={() =>
                    onNavigate(
                      feature.title === "Resume Analysis"
                        ? "resume"
                        : feature.title === "Job Matching"
                        ? "job-matching"
                        : feature.title === "Interview Preparation"
                        ? "interview-prep"
                        : "progress"
                    )
                  }
                  className={`w-full text-left rounded-xl border p-6 transition hover:border-blue-500/50 ${cardStyle}`}
                >

                  <div className={`mb-4 inline-flex rounded-lg p-3 ${feature.bg}`}>
                    <Icon size={24} className={feature.color} />
                  </div>

                  <h3 className="text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className={`mt-2 text-sm leading-6 ${mutedText}`}>
                    {feature.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm text-blue-500">
                    Open feature
                    <ArrowUpRight size={16} />
                  </div>

                </button>
              );
            })}

          </div>

        </section>

        {/* Bottom Section */}
        <section className={`mt-10 rounded-xl border p-6 ${cardStyle}`}>

          <h2 className="text-lg font-semibold">
            Your Next Step
          </h2>

          <p className={`mt-2 text-sm ${mutedText}`}>
            Start by uploading your resume. CareerPilot AI will help
            you understand your strengths and areas for improvement.
          </p>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;
