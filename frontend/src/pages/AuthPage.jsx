import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { SparklesIcon } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
// Using Google's TEST keys - they work on localhost without registration
const RECAPTCHA_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [needsVerification, setNeedsVerification] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);
  const [recaptchaRendered, setRecaptchaRendered] = useState(false);
  
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);

  // Load reCAPTCHA script
  useEffect(() => {
    // Remove existing script if any
    const existingScript = document.querySelector('script[src*="recaptcha"]');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
    script.async = true;
    script.defer = true;
    
    // Global callback for when reCAPTCHA loads
    window.onRecaptchaLoad = () => {
      console.log("reCAPTCHA loaded!");
      setRecaptchaLoaded(true);
      renderRecaptcha();
    };

    script.onerror = () => {
      console.error("Failed to load reCAPTCHA");
      setError("Failed to load security verification. Please refresh the page.");
    };

    document.head.appendChild(script);

    return () => {
      if (window.onRecaptchaLoad) {
        delete window.onRecaptchaLoad;
      }
    };
  }, []);

  // Re-render captcha when mode changes
  useEffect(() => {
    if (recaptchaLoaded && !recaptchaRendered) {
      setTimeout(() => renderRecaptcha(), 200);
    }
  }, [mode, recaptchaLoaded, recaptchaRendered]);

  const renderRecaptcha = () => {
    const container = document.getElementById("recaptcha-container");
    if (!container || !window.grecaptcha) {
      console.log("Container or grecaptcha not ready");
      return;
    }
    
    try {
      // Clear previous captcha
      container.innerHTML = "";
      
      // Render new captcha
      const widgetId = window.grecaptcha.render("recaptcha-container", {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token) => {
          console.log("Captcha completed!");
          setRecaptchaToken(token);
          setError("");
        },
        "expired-callback": () => {
          console.log("Captcha expired");
          setRecaptchaToken("");
        },
        "error-callback": () => {
          console.log("Captcha error");
          setError("reCAPTCHA error. Please try again.");
        }
      });
      
      setRecaptchaRendered(true);
      console.log("Captcha rendered with widget ID:", widgetId);
    } catch (e) {
      console.error("Error rendering captcha:", e);
      // Try again after a delay
      setTimeout(() => {
        setRecaptchaRendered(false);
      }, 1000);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    setNeedsVerification(false);

    if (!recaptchaToken) {
      setError("⚠️ Please complete the captcha verification");
      setLoading(false);
      return;
    }

    try {
      if (mode === "login") {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: form.email,
            password: form.password,
            recaptchaToken,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          if (data.needsVerification) {
            setNeedsVerification(true);
            setError(data.message);
          } else {
            setError(data.message || "Login failed");
          }
          window.grecaptcha?.reset();
          setRecaptchaToken("");
          setLoading(false);
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setSuccess(`Welcome back, ${data.user.name}! 👋`);
        
        setTimeout(() => {
          navigate("/dashboard");
          window.location.reload();
        }, 1000);
        
      } else {
        const res = await fetch(`${API_URL}/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            password: form.password,
            recaptchaToken,
          }),
        });

        const data = await res.json();

        if (!res.ok) {
          setError(data.message || "Registration failed");
          window.grecaptcha?.reset();
          setRecaptchaToken("");
          setLoading(false);
          return;
        }

        setSuccess("🎉 Account created! Check your email to verify your account.");
        setForm({ name: "", email: "", password: "" });
        window.grecaptcha?.reset();
        setRecaptchaToken("");
      }
    } catch (err) {
      setError("Cannot connect to server. Make sure backend is running on port 3000.");
      window.grecaptcha?.reset();
      setRecaptchaToken("");
    } finally {
      setLoading(false);
    }
  };

  const handleResendVerification = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/auth/resend-verification`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email }),
      });
      const data = await res.json();
      setSuccess(data.message);
      setError("");
      setNeedsVerification(false);
    } catch (err) {
      setError("Failed to resend email");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    setError("");
    setSuccess("");
    setNeedsVerification(false);
    setForm({ name: "", email: "", password: "" });
    setRecaptchaRendered(false);
    window.grecaptcha?.reset();
    setRecaptchaToken("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 flex items-center justify-center py-12 px-4">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-8 items-center">
        
        {/* Left Side - Hero */}
        <div className="hidden md:block space-y-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="size-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
              <SparklesIcon className="size-7 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-2xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-mono tracking-wider">
                Talent IQ
              </span>
              <span className="text-xs text-base-content/60 font-medium -mt-1">Code Together</span>
            </div>
          </Link>

          <div className="space-y-4">
            <div className="badge badge-primary badge-lg">
              🔐 Secure Platform
            </div>
            <h1 className="text-5xl font-black leading-tight">
              Sharpen your<br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                problem-solving
              </span><br />
              skills daily.
            </h1>
            <p className="text-base-content/70 text-lg max-w-md">
              Practice real interview problems, track your progress,
              and level up your coding career — all in one place.
            </p>
          </div>

          <div className="stats stats-horizontal shadow-lg bg-base-100">
            <div className="stat">
              <div className="stat-value text-primary">6+</div>
              <div className="stat-title">Problems</div>
            </div>
            <div className="stat">
              <div className="stat-value">✓</div>
              <div className="stat-title">Verified</div>
            </div>
            <div className="stat">
              <div className="stat-value text-accent">∞</div>
              <div className="stat-title">Practice</div>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold">
                {mode === "login" ? "Welcome back" : "Create account"}
              </h2>
              <p className="text-base-content/60 mt-2">
                {mode === "login"
                  ? "Sign in to continue your practice streak"
                  : "Join thousands of developers leveling up"}
              </p>
            </div>

            {/* Tabs */}
            <div className="tabs tabs-boxed mb-4">
              <button
                type="button"
                className={`tab flex-1 ${mode === "login" ? "tab-active" : ""}`}
                onClick={() => switchMode("login")}
              >
                Sign In
              </button>
              <button
                type="button"
                className={`tab flex-1 ${mode === "register" ? "tab-active" : ""}`}
                onClick={() => switchMode("register")}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "register" && (
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">Full Name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    required
                  />
                </div>
              )}

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email</span>
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  className="input input-bordered w-full"
                  required
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Password</span>
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder={mode === "register" ? "Min. 6 characters" : "Enter your password"}
                  value={form.password}
                  onChange={handleChange}
                  className="input input-bordered w-full"
                  required
                  minLength={6}
                />
              </div>

              {/* reCAPTCHA - with prominent styling */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium text-warning">🔒 Security Check</span>
                </label>
                <div className="bg-base-200 p-4 rounded-lg border-2 border-dashed border-primary/30">
                  <div 
                    id="recaptcha-container" 
                    className="flex justify-center items-center min-h-[78px]"
                    style={{ transform: 'scale(0.95)', transformOrigin: 'center' }}
                  ></div>
                  {!recaptchaLoaded && (
                    <div className="text-center text-sm text-base-content/60 py-4">
                      <span className="loading loading-spinner loading-sm mr-2"></span>
                      Loading security verification...
                    </div>
                  )}
                  {recaptchaLoaded && !recaptchaRendered && (
                    <div className="text-center text-sm text-warning py-4">
                      Initializing captcha...
                    </div>
                  )}
                </div>
              </div>

              {error && (
                <div className="alert alert-error">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              {needsVerification && (
                <button
                  type="button"
                  onClick={handleResendVerification}
                  className="btn btn-outline btn-sm w-full"
                  disabled={loading}
                >
                  📧 Resend Verification Email
                </button>
              )}

              {success && (
                <div className="alert alert-success">
                  <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{success}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary w-full"
                disabled={loading || !recaptchaToken}
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Please wait...
                  </>
                ) : mode === "login" ? (
                  "Sign In →"
                ) : (
                  "Create Account →"
                )}
              </button>
            </form>

            <div className="text-center mt-4 text-sm text-base-content/60">
              {mode === "login" ? (
                <>
                  Don't have an account?{" "}
                  <button 
                    type="button"
                    onClick={() => switchMode("register")} 
                    className="link link-primary font-medium"
                  >
                    Register here
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button 
                    type="button"
                    onClick={() => switchMode("login")} 
                    className="link link-primary font-medium"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>

            {/* Debug info */}
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-4 p-3 bg-base-200 rounded-lg text-xs font-mono space-y-1">
                <p>🔧 Debug Info:</p>
                <p>• Script: {recaptchaLoaded ? '✓ Loaded' : '⏳ Loading...'}</p>
                <p>• Widget: {recaptchaRendered ? '✓ Rendered' : '⏳ Rendering...'}</p>
                <p>• Token: {recaptchaToken ? '✓ Valid' : '❌ Not completed'}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}