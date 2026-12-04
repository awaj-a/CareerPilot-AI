
import { useState } from "react";
import { Sparkles, Mail, Lock } from "lucide-react";
import API from "../services/api";

function Login({ onLogin, onSwitchToRegister, onClose }) {
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotMessage, setForgotMessage] = useState("");
  const [forgotError, setForgotError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/login", {
        email,
        password,
      });

      localStorage.setItem(
        "careerpilot_token",
        response.data.access_token
      );

      onLogin(response.data.user);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Unable to log in. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
  setForgotLoading(true);
  setForgotMessage("");
  setForgotError("");

  try {
    const response = await API.post("/forgot-password", {
      email: email,
    });

    setForgotMessage(response.data.message);
  } catch (error) {
    setForgotError(
      error.response?.data?.detail || "Unable to send reset email. Please try again."
    );
  } finally {
    setForgotLoading(false);
  }
};

  return (
    <div
  className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm text-white"
  onClick={onClose}
>
      <div
  className="relative w-full max-w-lg rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl"
  onClick={(e) => e.stopPropagation()}
>
  <button
  type="button"
  onClick={onClose}
  className="absolute right-5 top-5 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
  aria-label="Close login"
>
  ✕
</button>

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600/20">
            <Sparkles className="text-blue-400" size={28} />
          </div>

          <h1 className="text-3xl font-bold">
            CareerPilot <span className="text-blue-400">AI</span>
          </h1>

          <p className="mt-2 text-slate-400">
            Your journey to a better career starts here.
          </p>
        </div>

        <h2 className="text-xl font-semibold">Welcome back!</h2>
        <p className="mt-1 text-sm text-slate-400">
          Sign in to continue to your dashboard.
        </p>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Email Address
            </label>

            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-800 px-3">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your registered email"
                className="w-full bg-transparent p-3 text-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Password
            </label>

            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-800 px-3">
              <Lock size={18} className="text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full bg-transparent p-3 text-white outline-none"
              />
            </div>

            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Forgot password?
              </button>
            </div>

            
      
{showForgotPassword && (
  <div className="mt-3 rounded-lg bg-blue-500/10 p-4">
    <p className="mb-3 text-sm text-slate-300">
      Enter your registered email address. We'll send you a password reset link.
    </p>

    <button
      type="button"
      onClick={handleForgotPassword}
      disabled={forgotLoading}
      className="w-full rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700 disabled:opacity-50"
    >
      {forgotLoading ? "Sending..." : "Send Reset Link"}
    </button>

    {forgotMessage && (
      <p className="mt-3 text-sm text-green-400">
        {forgotMessage}
      </p>
    )}

    {forgotError && (
      <p className="mt-3 text-sm text-red-400">
        {forgotError}
      </p>
    )}

    <button
      type="button"
      onClick={() => setShowForgotPassword(false)}
      className="mt-3 text-sm text-blue-400 underline"
    >
      Close
    </button>
  </div>
)}


        </div>

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold transition hover:bg-blue-700 disabled:opacity-60 !text-white"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Don't have an account?{" "}
          <button
            onClick={onSwitchToRegister}
            className="font-semibold text-blue-400 hover:text-blue-300"
          >
            Create account
          </button>
        </p>

      </div>
    </div>
  );
}

export default Login;
