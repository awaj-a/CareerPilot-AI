
import { useState, useEffect } from "react";
import Login from "./components/Login";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import ResumeAnalysis from "./components/ResumeAnalysis";
import JobMatching from "./components/JobMatching";
import ResetPassword from "./components/ResetPassword";
import InterviewPreparation from "./components/InterviewPreparation";
import Progress from "./components/Progress";
import Profile from "./components/Profile";
import Settings from "./components/Settings";

function App() {
  const [profile, setProfile] = useState(() => {
    const savedProfile = localStorage.getItem("careerpilot_user");
    const token = localStorage.getItem("careerpilot_token");

    if (!savedProfile || !token) return null;

    try {
      return JSON.parse(savedProfile);
    } catch {
      localStorage.removeItem("careerpilot_user");
      localStorage.removeItem("careerpilot_token");
      return null;
    }
  });

  const [authPage, setAuthPage] = useState("register");
  const [activePage, setActivePage] = useState("dashboard");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigateTo = (page) => {
  window.history.pushState({ page }, "", `#${page}`);
  setActivePage(page);
  };
  const [isLight, setIsLight] = useState(
  localStorage.getItem("careerpilot_theme") !== "dark"
  );
  useEffect(() => {
  document.documentElement.classList.toggle("light-theme", isLight);
  }, [isLight]);

  const toggleTheme = () => {
    const newTheme = !isLight;
    setIsLight(newTheme);

    localStorage.setItem(
      "careerpilot_theme",
      newTheme ? "light" : "dark"
    );
  };

useEffect(() => {
  window.history.replaceState(
    { page: activePage },
    "",
    `#${activePage}`
  );

  const handlePopState = (event) => {
    const page = event.state?.page || "dashboard";
    setActivePage(page);
  };

  window.addEventListener("popstate", handlePopState);

  return () => {
    window.removeEventListener("popstate", handlePopState);
  };
}, []);

  const handleAuthSuccess = (user) => {
    localStorage.setItem("careerpilot_user", JSON.stringify(user));
    setProfile(user);
    setActivePage("dashboard");
  };
  const handleProfileUpdate = (updatedUser) => {
    localStorage.setItem("careerpilot_user", JSON.stringify(updatedUser));
    setProfile(updatedUser);
    };

  const handleLogout = () => {
    localStorage.removeItem("careerpilot_token");
    localStorage.removeItem("careerpilot_user");
    setProfile(null);
    setAuthPage("login");
    setActivePage("dashboard");
  };

  if (window.location.pathname === "/reset-password") {
  return <ResetPassword />;
  }

  if (!profile) {
  return (
    <>
      <Onboarding
        onProfileCreated={handleAuthSuccess}
        onSwitchToLogin={() => setShowLoginModal(true)}
      />

      {showLoginModal && (
        <Login
          onLogin={handleAuthSuccess}
          onSwitchToRegister={() => setShowLoginModal(false)}
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </>
  );
}

  if (activePage === "resume") {
    return (
      <ResumeAnalysis
        onBack={() => navigateTo("dashboard")}
        isLight={isLight}
      />
    );
  }

  if (activePage === "job-matching") {
    return <JobMatching onBack={() => navigateTo("dashboard")} />;
  }

  if (activePage === "interview-prep") {
    return (
      <InterviewPreparation
        onBack={() => navigateTo("dashboard")}
      />
    );
  }

  if (activePage === "progress") {
    return <Progress onBack={() => navigateTo("dashboard")} />;
  }

  if (activePage === "notifications") {
  return <div>Notifications page coming soon</div>;
  }

  if (activePage === "profile") {
    return (
      <Profile
        profile={profile}
        onBack={() => navigateTo("dashboard")}
        onProfileUpdate={handleProfileUpdate}
      />
    );
  }

  if (activePage === "settings") {
    return (
      <Settings
        profile={profile}
        onBack={() => navigateTo("dashboard")}
        isLight={isLight}
        toggleTheme={toggleTheme}
      />
    );
  }

  return (
    <Dashboard
      onProfileUpdate={handleProfileUpdate}
      profile={profile}
      onNavigate={navigateTo}
      onLogout={handleLogout}
      isLight={isLight}
      toggleTheme={toggleTheme}
    />
  );
}

export default App;
