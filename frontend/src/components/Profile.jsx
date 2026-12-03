import { useState } from "react";
import API from "../services/api";

function Profile({ profile, onBack, onProfileUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    full_name: profile?.full_name || "",
    college: profile?.college || "",
    degree: profile?.degree || "",
    current_year: profile?.current_year || "",
    skills: profile?.skills || [],
  });

  const handleEdit = () => {
    setForm({
      full_name: profile?.full_name || "",
      college: profile?.college || "",
      degree: profile?.degree || "",
      current_year: profile?.current_year || "",
      skills: profile?.skills || [],
    });

    setError("");
    setIsEditing(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");

    try {
      const response = await API.put("/users/me", form);

      onProfileUpdate(response.data);
      setIsEditing(false);
    } catch (err) {
      console.error("Profile update failed:", err);

      setError(
        err.response?.data?.detail ||
          "Failed to update profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSkillsChange = (value) => {
    setForm({
      ...form,
      skills: value
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    });
  };

  const fields = [
    { label: "Full Name", field: "full_name" },
    { label: "College", field: "college" },
    { label: "Degree", field: "degree" },
    { label: "Current Year", field: "current_year" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-white md:px-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-400">
            ACCOUNT
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            My Profile
          </h1>

          <p className="mt-2 text-slate-400">
            Manage your personal and academic information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6">

          {/* Profile Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-2xl font-bold !text-white">
                {profile?.full_name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  {profile?.full_name || "User"}
                </h2>

                <p className="text-sm text-slate-400">
                  {profile?.email}
                </p>
              </div>
            </div>

            {!isEditing && (
              <button
                onClick={handleEdit}
                className="rounded-lg border border-blue-500 px-4 py-2 text-sm text-blue-400 transition hover:bg-blue-500/10"
              >
                Edit Profile
              </button>
            )}
          </div>

          {/* Profile Information */}
          {!isEditing ? (
            <div className="grid gap-5 sm:grid-cols-2">

              {fields.map((item) => (
                <div
                  key={item.field}
                  className="rounded-xl border border-slate-700/50 bg-slate-900/50 p-4"
                >
                  <p className="mb-2 text-sm text-slate-400">
                    {item.label}
                  </p>

                  <p className="font-medium">
                    {profile?.[item.field] || "Not provided"}
                  </p>
                </div>
              ))}

              {/* Skills */}
              <div className="sm:col-span-2 rounded-xl border border-slate-700/50 bg-slate-900/50 p-4">
                <p className="mb-3 text-sm text-slate-400">
                  Skills
                </p>

                <div className="flex flex-wrap gap-2">
                  {profile?.skills?.length > 0 ? (
                    profile.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400"
                      >
                        {skill}
                      </span>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">
                      No skills added yet
                    </p>
                  )}
                </div>
              </div>

            </div>
          ) : (
            /* Edit Form */
            <div>
              <h3 className="mb-5 text-lg font-semibold">
                Edit Your Details
              </h3>

              {fields.map((item) => (
                <div key={item.field} className="mb-4">
                  <label className="mb-2 block text-sm text-slate-400">
                    {item.label}
                  </label>

                  <input
                    type="text"
                    value={form[item.field]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        [item.field]: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none transition focus:border-blue-500"
                  />
                </div>
              ))}

              {/* Skills */}
              <div className="mb-4">
                <label className="mb-2 block text-sm text-slate-400">
                  Skills
                </label>

                <input
                  type="text"
                  value={form.skills.join(", ")}
                  onChange={(e) => handleSkillsChange(e.target.value)}
                  placeholder="Python, React, SQL, Machine Learning"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 outline-none transition focus:border-blue-500"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Separate your skills using commas.
                </p>
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="mb-2 block text-sm text-slate-400">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile?.email || ""}
                  disabled
                  className="w-full cursor-not-allowed rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-3 text-slate-500"
                />

                <p className="mt-2 text-xs text-slate-500">
                  Email address cannot be changed.
                </p>
              </div>

              {error && (
                <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium transition hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  onClick={() => {
                    setIsEditing(false);
                    setError("");
                  }}
                  disabled={saving}
                  className="rounded-lg border border-slate-700 px-5 py-2.5 transition hover:bg-slate-800"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;