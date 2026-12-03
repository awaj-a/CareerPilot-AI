import { changePassword } from "../services/api";
import { useState } from "react";
import {
  ArrowLeft,
  Moon,
  Sun,
  Bell,
  Shield,
  UserRound,
  Mail,
  Lock,
} from "lucide-react";

function Settings({ profile, onBack, isLight, toggleTheme }) {
  
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    careerUpdates: true,
    interviewReminders: true,
  });

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleChangePassword = async (e) => {
  e.preventDefault();
  setPasswordMessage("");
  setPasswordError(false);

  if (newPassword.length < 8) {
    setPasswordError(true);
    setPasswordMessage("New password must be at least 8 characters long.");
    return;
  }

  if (newPassword !== confirmPassword) {
    setPasswordError(true);
    setPasswordMessage("New passwords do not match.");
    return;
  }

  setPasswordLoading(true);

  try {
    await changePassword({
      current_password: currentPassword,
      new_password: newPassword,
    });

    setPasswordMessage("Password changed successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  } catch (error) {
    setPasswordError(true);
    setPasswordMessage(
      error.response?.data?.detail || "Failed to change password."
    );
  } finally {
    setPasswordLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-8 text-white md:px-10">
      <div className="mx-auto max-w-4xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-blue-400">
            PREFERENCES
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Settings
          </h1>

          <p className="mt-2 text-slate-400">
            Customize your CareerPilot experience.
          </p>
        </div>

        {/* Settings Cards */}
        <div className="space-y-6">

          {/* Appearance */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <Sun size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Appearance
                </h2>
                <p className="text-sm text-slate-400">
                  Choose your preferred theme.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                onClick={() => {
                    if (isLight) toggleTheme();
                }}
                className={`flex items-center gap-3 rounded-xl border p-4 transition ${
                  !isLight
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-700 bg-slate-900/50 hover:border-slate-600"
                }`}
              >
                <Moon size={20} className="text-blue-400" />

                <div className="text-left">
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-xs text-slate-400">
                    Dark appearance
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                    if (!isLight) toggleTheme();
                }}
                className={`flex items-center gap-3 rounded-xl border p-4 transition ${
                  isLight
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-slate-700 bg-slate-900/50 hover:border-slate-600"
                }`}
              >
                <Sun size={20} className="text-yellow-400" />

                <div className="text-left">
                  <p className="font-medium">Light Mode</p>
                  <p className="text-xs text-slate-400">
                    Light appearance
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <Bell size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Notifications
                </h2>
                <p className="text-sm text-slate-400">
                  Manage what updates you receive.
                </p>
              </div>
            </div>

            {[
              {
                key: "email",
                title: "Email Notifications",
                description: "Receive important updates through email.",
              },
              {
                key: "careerUpdates",
                title: "Career Updates",
                description: "Get notified about relevant career opportunities.",
              },
              {
                key: "interviewReminders",
                title: "Interview Reminders",
                description: "Receive reminders for your interview preparation.",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 border-t border-slate-700/50 py-4"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-slate-400">
                    {item.description}
                  </p>
                </div>

                <button
                  onClick={() => toggleNotification(item.key)}
                  className={`relative h-6 w-11 rounded-full transition ${
                    notifications[item.key]
                      ? "bg-blue-600"
                      : "bg-slate-600"
                  }`}
                >
                  <span
                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                      notifications[item.key]
                        ? "left-6"
                        : "left-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Account */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <UserRound size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Account
                </h2>
                <p className="text-sm text-slate-400">
                  Your account information.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-900/50 p-4">
                <UserRound size={18} className="text-slate-400" />

                <div>
                  <p className="text-sm text-slate-400">
                    Name
                  </p>
                  <p className="font-medium">
                    {profile?.full_name || "Not provided"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-slate-700/50 bg-slate-900/50 p-4">
                <Mail size={18} className="text-slate-400" />

                <div>
                  <p className="text-sm text-slate-400">
                    Email
                  </p>
                  <p className="font-medium">
                    {profile?.email || "Not provided"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                <Shield size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold">
                  Security
                </h2>
                <p className="text-sm text-slate-400">
                  Manage your account security.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-700/50 bg-slate-900/50 p-4">
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <Lock size={18} className="text-slate-400" />

      <div>
        <p className="font-medium">Change Password</p>
        <p className="text-sm text-slate-400">
          Update your account password.
        </p>
      </div>
    </div>

    <button
      onClick={() => {
        setShowPasswordForm(!showPasswordForm);
        setPasswordMessage("");
      }}
      className="rounded-lg border border-slate-700 px-3 py-2 text-sm transition hover:border-slate-500"
    >
      {showPasswordForm ? "Cancel" : "Change"}
    </button>
  </div>

  {showPasswordForm && (
    <form
      onSubmit={handleChangePassword}
      className="mt-4 space-y-3"
    >
      <input
        type="password"
        placeholder="Current password"
        value={currentPassword}
        onChange={(e) => setCurrentPassword(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm outline-none focus:border-blue-500"
        required
      />

      <input
        type="password"
        placeholder="New password (minimum 8 characters)"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm outline-none focus:border-blue-500"
        required
      />

      <input
        type="password"
        placeholder="Confirm new password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm outline-none focus:border-blue-500"
        required
      />

      {passwordMessage && (
        <p className={`text-sm ${passwordError ? "text-red-400" : "text-green-400"}`}>
          {passwordMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={passwordLoading}
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        {passwordLoading ? "Updating..." : "Update Password"}
      </button>
    </form>
  )}
</div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Settings;
