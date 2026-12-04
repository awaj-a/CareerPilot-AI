
import { useState } from "react";
import API from "../services/api";

const skillCategories = {
  "Programming Languages": [
    "Python", "Java", "C", "C++", "JavaScript", "TypeScript",
    "C#", "PHP", "Go", "Rust", "Kotlin", "Swift", "R"
  ],
  "Web Development": [
    "HTML", "CSS", "React", "Angular", "Vue.js", "Node.js",
    "Express.js", "Next.js", "Tailwind CSS", "Bootstrap",
    "REST API", "FastAPI", "Django", "Flask"
  ],
  "Databases": [
    "SQL", "MySQL", "PostgreSQL", "MongoDB", "SQLite",
    "Firebase", "Redis", "Oracle"
  ],
  "AI / ML & Data Science": [
    "Machine Learning", "Deep Learning", "Artificial Intelligence",
    "Generative AI", "Natural Language Processing",
    "Computer Vision", "TensorFlow", "PyTorch", "Scikit-learn",
    "Pandas", "NumPy", "Data Analysis", "Data Visualization",
    "Power BI", "Tableau"
  ],
  "Tools & Platforms": [
    "Git", "GitHub", "Docker", "Kubernetes", "AWS",
    "Microsoft Azure", "Google Cloud", "Postman", "Linux",
    "n8n", "Figma", "VS Code"
  ],
  "Core Computer Science": [
    "Data Structures and Algorithms", "Object-Oriented Programming",
    "DBMS", "Operating Systems", "Computer Networks",
    "Software Engineering", "Cyber Security"
  ],
  "Soft Skills": [
    "Communication", "Teamwork", "Leadership",
    "Problem Solving", "Critical Thinking", "Adaptability",
    "Time Management", "Public Speaking"
  ]
};

function Onboarding({ onProfileCreated, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    college: "",
    degree: "",
    currentYear: "",
  });

  const [search, setSearch] = useState("");
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [createdUser, setCreatedUser] = useState(null);

  const updateField = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const toggleSkill = (skill) => {
    setSelectedSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    );
  };

  const filteredCategories = Object.entries(skillCategories)
    .map(([category, skills]) => ({
      category,
      skills: skills.filter((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((item) => item.skills.length > 0);

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (selectedSkills.length === 0) {
    setError("Please select at least one skill.");
    return;
  }

  setLoading(true);

  try {
    const userData = {
      full_name: formData.fullName,
      email: formData.email,
      password: formData.password,
      college: formData.college,
      degree: formData.degree,
      current_year: formData.currentYear,
      skills: selectedSkills,
    };

    await API.post("/users/", userData);

    const loginResponse = await API.post("/login", {
      email: formData.email,
      password: formData.password,
    });

    localStorage.setItem(
      "careerpilot_token",
      loginResponse.data.access_token
    );

    setCreatedUser(loginResponse.data.user);
    onProfileCreated(loginResponse.data.user);

    } catch (err) {
    console.error("Profile creation error:", err);

    const detail = err.response?.data?.detail;

    if (typeof detail === "string") {
      setError(detail);
    } else if (Array.isArray(detail)) {
      setError(detail.map((item) => item.msg || String(item)).join(", "));
    } else if (err.response) {
      setError(`Server error: ${err.response.status}`);
    } else {
      setError("Unable to connect to the backend. Check whether FastAPI is running.");
    }

  } finally {
    setLoading(false);
  }
};


  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
        <div className="w-full max-w-xl rounded-2xl bg-slate-900 p-8 text-center">
          <h1 className="text-3xl font-bold text-white">
            Profile Created!
          </h1>

          <p className="mt-3 text-slate-400">
            Your career profile has been saved successfully.
          </p>

          <div className="mt-6 space-y-2 text-left text-slate-300">
            <p><strong>User ID:</strong> {createdUser?.id}</p>
            <p><strong>Name:</strong> {formData.fullName}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>College:</strong> {formData.college}</p>
            <p><strong>Degree:</strong> {formData.degree}</p>
            <p><strong>Year:</strong> {formData.currentYear}</p>
            <p><strong>Skills:</strong></p>

            <div className="flex flex-wrap gap-2">
              {selectedSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => setSubmitted(false)}
            className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            Edit Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 lg:flex">
  {/* Left branding panel */}
  <div className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 px-10 py-12 lg:w-1/2 lg:px-16 xl:px-20">
        <div className="mb-12 flex items-center gap-3">
  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/20 text-blue-400">
    ✦
  </div>
  <span className="text-xl font-bold !text-white">
    CareerPilot <span className="text-blue-400">AI</span>
  </span>
</div>

<div className="my-auto max-w-xl">
  <p className="mb-4 inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-wider text-blue-300">
    YOUR CAREER JOURNEY STARTS HERE
  </p>

  <h1 className="text-4xl font-bold leading-tight !text-white sm:text-5xl xl:text-6xl">
    Build your career.
    <br />
    <span className="text-blue-400">Own your future.</span>
  </h1>

  <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
    Discover your strengths, prepare for placements, and take
    confident steps towards your dream career with AI-powered guidance.
  </p>

  <div className="mt-12 space-y-5">
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
          ✦
        </div>
        <div>
          <h3 className="font-semibold !text-white">Resume Analysis</h3>
          <p className="mt-1 text-sm text-slate-400">
            Discover your strengths and improve your resume.
          </p>
        </div>
      </div>
    </div>

    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
          ✓
        </div>
        <div>
          <h3 className="font-semibold !text-white">Interview Preparation</h3>
          <p className="mt-1 text-sm text-slate-400">
            Practice interviews and track your improvement.
          </p>
        </div>
      </div>
    </div>

    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
          ↗
        </div>
        <div>
          <h3 className="font-semibold !text-white">Job Matching</h3>
          <p className="mt-1 text-sm text-slate-400">
            Find opportunities aligned with your skills.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
</div>

<div className="flex min-h-screen w-full items-start justify-center overflow-y-auto px-6 py-12 lg:w-1/2 lg:px-12">
  <div className="w-full max-w-xl">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
  Create your account
</h1>

        <p className="mt-3 text-slate-400">
  Let's build your career profile and personalize your journey.
</p>

        <form onSubmit={handleSubmit} className="mt-10 space-y-7">
          {[
            { label: "Full Name", name: "fullName", type: "text", placeholder: "Enter your full name" },
            { label: "Email Address", name: "email", type: "email", placeholder: "Enter your email" },
            { label: "Password", name: "password", type: "password", placeholder: "Create a password (minimum 8 characters)" },
            { label: "College / University", name: "college", type: "text", placeholder: "Enter your college name" },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-white">
                {field.label}
              </label>

              <input
                required
                minLength={field.name === "password" ? 8 : undefined}
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={updateField}
                placeholder={field.placeholder}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
              />
            </div>
          ))}

          <div>
            <label className="mb-2 block text-white">Degree</label>

            <select
              required
              name="degree"
              value={formData.degree}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            >
              <option value="">Select your degree</option>
              <option>B.Tech</option>
              <option>BCA</option>
              <option>MCA</option>
              <option>B.Sc</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-white">Current Year</label>

            <select
              required
              name="currentYear"
              value={formData.currentYear}
              onChange={updateField}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            >
              <option value="">Select your year</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
              <option>Graduate</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-white">
              Skills <span className="text-slate-400">(Select multiple)</span>
            </label>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for skills..."
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white outline-none focus:border-blue-500"
            />

            <div className="mt-3 max-h-72 space-y-4 overflow-y-auto rounded-lg border border-slate-700 bg-slate-800 p-4">
              {filteredCategories.length > 0 ? (
                filteredCategories.map(({ category, skills }) => (
                  <div key={category}>
                    <h3 className="mb-2 text-sm font-semibold text-blue-400">
                      {category}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => {
                        const selected = selectedSkills.includes(skill);

                        return (
                          <button
                            key={skill}
                            type="button"
                            onClick={() => toggleSkill(skill)}
                            className={`rounded-full border px-3 py-1.5 text-sm transition ${
                              selected
                                ? "border-blue-500 bg-blue-600 text-white"
                                : "border-slate-600 text-slate-300 hover:border-blue-500"
                            }`}
                          >
                            {selected ? "✓ " : "+ "}{skill}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-400">
                  No matching skills found.
                </p>
              )}
            </div>

            <p className="mt-2 text-sm text-slate-400">
              {selectedSkills.length} skills selected
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {selectedSkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className="rounded-full bg-blue-600/20 px-3 py-1.5 text-sm text-blue-300 hover:bg-red-500/20"
                >
                  {skill} ×
                </button>
              ))}
            </div>
          </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold !text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating Profile..." : "Create My Profile"}
          </button>
        </form>
        <p className="mt-5 text-center text-sm text-slate-400">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="font-semibold text-blue-400 hover:text-blue-300"
        >
            Login
          </button>
        </p>
            </div>
          </div>
        </div>
        );
      }

export default Onboarding;
