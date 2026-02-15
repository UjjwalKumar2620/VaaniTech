import { WaveBackground } from "./components/WaveBackground";
import { CustomCursor } from "./components/CustomCursor";
import { HomePage } from "./components/HomePage";
import { SkillsSection } from "./components/SkillsSection";
import { AISection } from "./components/AISection";
import { PackagesSection } from "./components/PackagesSection";
import { ContactSection } from "./components/ContactSection";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Dashboard } from "./components/Dashboard";
import { useState, useEffect } from "react";
import { checkAuthStatus } from "./services/api";

export default function App() {
  const [currentView, setCurrentView] = useState<
    "home" | "login" | "signup" | "dashboard"
  >("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authStatus = await checkAuthStatus();
        if (authStatus.isAuthenticated) {
          setIsLoggedIn(true);
          setCurrentView("dashboard");
        }
      } catch (error) {
        console.log('Not authenticated');
      }
    };

    // Check if we're on the dashboard route (OAuth callback)
    if (window.location.pathname === '/dashboard') {
      checkAuth();
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentView("dashboard");
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView("home");
  };

  const handleStartPractice = () => {
    setShowLoginModal(true);
    setCurrentView("login");
  };

  if (currentView === "login") {
    return (
      <Login
        onLogin={handleLogin}
        onBack={() => {
          setCurrentView("home");
          setShowLoginModal(false);
        }}
        onSignup={() => setCurrentView("signup")}
      />
    );
  }

  if (currentView === "signup") {
    return (
      <Signup
        onSignup={handleLogin}
        onBack={() => {
          setCurrentView("home");
          setShowLoginModal(false);
        }}
        onLogin={() => setCurrentView("login")}
      />
    );
  }

  if (currentView === "dashboard") {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div className="size-full overflow-y-auto overflow-x-hidden cursor-none scroll-smooth">
      <CustomCursor />
      <WaveBackground />

      {/* Navigation Bar */}
      <nav className="fixed top-0 right-0 z-50 p-6 flex gap-4">
        <button
          onClick={() => setCurrentView("login")}
          className="interactive px-6 py-2 bg-white/90 backdrop-blur-sm text-[#301934] rounded-full shadow-lg hover:shadow-xl transition-all border-2 border-[#FFB300]"
        >
          Login
        </button>
        <button
          onClick={() => setCurrentView("signup")}
          className="interactive px-6 py-2 bg-gradient-to-r from-[#FFB300] to-[#9D4EDD] text-white rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          Sign Up
        </button>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen">
        <HomePage onStartPractice={handleStartPractice} />
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen">
        <SkillsSection />
      </section>

      {/* AI Section */}
      <section id="ai" className="min-h-screen">
        <AISection />
      </section>

      {/* Packages Section */}
      <section id="packages" className="min-h-screen">
        <PackagesSection />
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen">
        <ContactSection />
      </section>
    </div>
  );
}