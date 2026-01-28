import React, { useState, useRef, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import { 
  Menu, 
  X, 
  User, 
  Upload, 
  Video, 
  BarChart, 
  Settings, 
  LogOut,
  Home,
  Briefcase,
  Award,
  MessageSquare,
  FileText,
  Star,
  Mic,
  Camera,
  CheckCircle,
  LogIn,
  UserPlus
} from "lucide-react";

// App.css - Add this file in your project
import "./App.css";

// Component: Protected Route
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("isLoggedIn") === "true";
  return isAuthenticated ? children : <Navigate to="/login" />;
};

// Component: Landing Page
const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "white",
      padding: "20px",
      fontFamily: "'Inter', sans-serif"
    }}>
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 40px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "40px",
            height: "40px",
            background: "white",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#667eea",
            fontWeight: "bold",
            fontSize: "1.2em"
          }}>
            AI
          </div>
          <h1 style={{ fontSize: "1.8em", fontWeight: "bold" }}>Nexus AI</h1>
        </div>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <button 
            onClick={() => navigate("/login")}
            style={{
              padding: "10px 24px",
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: "25px",
              color: "white",
              cursor: "pointer",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.background = "rgba(255,255,255,0.3)"}
            onMouseOut={(e) => e.target.style.background = "rgba(255,255,255,0.2)"}
          >
            Login
          </button>
          <button 
            onClick={() => navigate("/signup")}
            style={{
              padding: "10px 24px",
              background: "white",
              border: "none",
              borderRadius: "25px",
              color: "#667eea",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
          >
            Get Started Free
          </button>
        </div>
      </nav>

      <main style={{
        maxWidth: "1200px",
        margin: "80px auto",
        padding: "0 40px",
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "3.5em",
          fontWeight: "bold",
          marginBottom: "20px",
          lineHeight: "1.2"
        }}>
          Ace Your Next Interview with <br />
          <span style={{ color: "#a78bfa" }}>AI-Powered Interview Assistant</span>
        </h1>
        
        <p style={{
          fontSize: "1.2em",
          opacity: 0.9,
          maxWidth: "700px",
          margin: "0 auto 40px",
          lineHeight: "1.6"
        }}>
          Practice with realistic AI interviews, get instant feedback, and track your progress. 
          From resume analysis to mock interviews - we've got you covered!
        </p>

        <div style={{ display: "flex", gap: "20px", justifyContent: "center", marginBottom: "60px" }}>
          <button 
            onClick={() => navigate("/signup")}
            style={{
              padding: "16px 40px",
              background: "white",
              color: "#667eea",
              border: "none",
              borderRadius: "30px",
              fontSize: "1.1em",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-3px)";
              e.target.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            <Star size={20} /> Start Free Trial
          </button>
          
          <button 
            onClick={() => navigate("/login")}
            style={{
              padding: "16px 40px",
              background: "transparent",
              color: "white",
              border: "2px solid white",
              borderRadius: "30px",
              fontSize: "1.1em",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.background = "rgba(255,255,255,0.1)"}
            onMouseOut={(e) => e.target.style.background = "transparent"}
          >
            Watch Demo
          </button>
        </div>

        {/* Features Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          marginTop: "80px"
        }}>
          {[
            { icon: <FileText />, title: "Resume Analyzer", desc: "AI-powered resume scoring and suggestions" },
            { icon: <Briefcase />, title: "AI Interviews", desc: "Realistic HR interviews with voice & video" },
            { icon: <BarChart />, title: "Skill Roadmap", desc: "Personalized learning path" },
            { icon: <MessageSquare />, title: "Instant Feedback", desc: "Detailed performance reports" }
          ].map((feature, idx) => (
            <div key={idx} style={{
              background: "rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
              borderRadius: "20px",
              padding: "30px",
              textAlign: "left",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-10px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
            >
              <div style={{
                width: "50px",
                height: "50px",
                background: "rgba(255,255,255,0.2)",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "20px"
              }}>
                {feature.icon}
              </div>
              <h3 style={{ fontSize: "1.3em", marginBottom: "10px" }}>{feature.title}</h3>
              <p style={{ opacity: 0.8, lineHeight: "1.5" }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <footer style={{
        textAlign: "center",
        padding: "40px",
        marginTop: "80px",
        borderTop: "1px solid rgba(255,255,255,0.1)"
      }}>
        <p style={{ opacity: 0.7 }}>© 2024 Nexus AI. All rights reserved.</p>
      </footer>
    </div>
  );
};

// Component: Login Page
const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Simple authentication
    if (email && password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      navigate("/dashboard");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{
        background: "white",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{
            width: "60px",
            height: "60px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.5em"
          }}>
            AI
          </div>
          <h2 style={{ color: "#333", fontSize: "1.8em", marginBottom: "10px" }}>Welcome Back</h2>
          <p style={{ color: "#666" }}>Sign in to your account</p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e5e7eb",
                borderRadius: "10px",
                fontSize: "1em",
                transition: "all 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              required
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
              <label style={{ color: "#555", fontWeight: "500" }}>Password</label>
              <button 
                type="button"
                style={{
                  background: "none",
                  border: "none",
                  color: "#667eea",
                  cursor: "pointer",
                  fontSize: "0.9em"
                }}
              >
                Forgot?
              </button>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e5e7eb",
                borderRadius: "10px",
                fontSize: "1em",
                transition: "all 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "1em",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s",
              marginBottom: "20px"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
          >
            Sign In
          </button>

          <div style={{ textAlign: "center", color: "#666", marginBottom: "20px" }}>
            Don't have an account?{" "}
            <button 
              type="button"
              onClick={() => navigate("/signup")}
              style={{
                background: "none",
                border: "none",
                color: "#667eea",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Sign up
            </button>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "15px" }}>
            <button 
              type="button"
              onClick={() => {
                setEmail("demo@skillverse.ai");
                setPassword("demo123");
              }}
              style={{
                padding: "8px 16px",
                background: "#f3f4f6",
                border: "none",
                borderRadius: "20px",
                color: "#666",
                cursor: "pointer",
                fontSize: "0.9em"
              }}
            >
              Demo Credentials
            </button>
            <button 
              type="button"
              onClick={() => navigate("/")}
              style={{
                padding: "8px 16px",
                background: "#f3f4f6",
                border: "none",
                borderRadius: "20px",
                color: "#666",
                cursor: "pointer",
                fontSize: "0.9em"
              }}
            >
              Back to Home
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Component: Signup Page
const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSignup = (e) => {
    e.preventDefault();
    if (formData.password === formData.confirmPassword) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", formData.email);
      localStorage.setItem("userName", formData.name);
      navigate("/dashboard");
    } else {
      alert("Passwords don't match!");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{
        background: "white",
        borderRadius: "20px",
        padding: "40px",
        width: "100%",
        maxWidth: "450px",
        boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
      }}>
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <div style={{
            width: "60px",
            height: "60px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.5em"
          }}>
            AI
          </div>
          <h2 style={{ color: "#333", fontSize: "1.8em", marginBottom: "10px" }}>Create Account</h2>
          <p style={{ color: "#666" }}>Start your journey with Nexus AI</p>
        </div>

        <form onSubmit={handleSignup}>
          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e5e7eb",
                borderRadius: "10px",
                fontSize: "1em",
                transition: "all 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              required
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e5e7eb",
                borderRadius: "10px",
                fontSize: "1em",
                transition: "all 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              required
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
              Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e5e7eb",
                borderRadius: "10px",
                fontSize: "1em",
                transition: "all 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              required
            />
          </div>

          <div style={{ marginBottom: "25px" }}>
            <label style={{ display: "block", marginBottom: "8px", color: "#555", fontWeight: "500" }}>
              Confirm Password
            </label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              style={{
                width: "100%",
                padding: "12px 16px",
                border: "2px solid #e5e7eb",
                borderRadius: "10px",
                fontSize: "1em",
                transition: "all 0.3s"
              }}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
              required
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontSize: "1em",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s",
              marginBottom: "20px"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
          >
            Create Account
          </button>

          <div style={{ textAlign: "center", color: "#666" }}>
            Already have an account?{" "}
            <button 
              type="button"
              onClick={() => navigate("/login")}
              style={{
                background: "none",
                border: "none",
                color: "#667eea",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Component: Dashboard Layout
const DashboardLayout = ({ children, activePage }) => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const userName = localStorage.getItem("userName") || "User";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    navigate("/login");
  };

  const menuItems = [
    
    { id: "overview", icon: <Home size={20} />, label: "Overview", path: "/dashboard" },
    { id: "resume", icon: <FileText size={20} />, label: "Resume Analyzer", path: "/dashboard/resume" },
    { id: "roadmap", icon: <Briefcase size={20} />, label: "Skill Roadmap", path: "/dashboard/roadmap" },
    { id: "interview", icon: <Video size={20} />, label: "AI Interview", path: "/dashboard/interview" },
    { id: "jobs", icon: <Briefcase size={20} />, label: "Job Board", path: "/dashboard/jobs" },
    { id: "feedback", icon: <BarChart size={20} />, label: "Feedback", path: "/dashboard/feedback" },
    { id: "profile", icon: <User size={20} />, label: "Profile", path: "/dashboard/profile" },
  ];

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#f8fafc",
      fontFamily: "'Inter', sans-serif"
    }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarOpen ? "260px" : "80px",
        background: "white",
        boxShadow: "2px 0 10px rgba(0,0,0,0.1)",
        transition: "all 0.3s",
        display: "flex",
        flexDirection: "column",
        position: "fixed",
        height: "100vh",
        zIndex: 100
      }}>
        {/* Logo */}
        <div style={{
          padding: "25px 20px",
          borderBottom: "1px solid #f1f5f9",
          display: "flex",
          alignItems: "center",
          gap: "12px"
        }}>
          <div style={{
            width: "40px",
            height: "40px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "bold",
            fontSize: "1.2em",
            flexShrink: 0
          }}>
            AI
          </div>
          {sidebarOpen && (
            <div>
              <h2 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b" }}>Nexus AI</h2>
              <p style={{ fontSize: "0.8em", color: "#64748b" }}>Jobs Platform</p>
            </div>
          )}
        </div>

        {/* Menu Items */}
        <div style={{ padding: "20px 0", flex: 1 }}>
          {menuItems.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "14px 20px",
                margin: "5px 10px",
                borderRadius: "10px",
                textDecoration: "none",
                color: activePage === item.id ? "#667eea" : "#64748b",
                background: activePage === item.id ? "#f1f5ff" : "transparent",
                fontWeight: activePage === item.id ? "600" : "500",
                transition: "all 0.2s"
              }}
              onMouseOver={(e) => {
                if (activePage !== item.id) {
                  e.target.style.background = "#f8fafc";
                }
              }}
              onMouseOut={(e) => {
                if (activePage !== item.id) {
                  e.target.style.background = "transparent";
                }
              }}
            >
              <div style={{ flexShrink: 0 }}>
                {item.icon}
              </div>
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </div>

        {/* User Profile & Logout */}
        <div style={{
          padding: "20px",
          borderTop: "1px solid #f1f5f9",
          marginTop: "auto"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "15px",
            padding: "10px",
            borderRadius: "10px",
            background: "#f8fafc"
          }}>
            <div style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              flexShrink: 0
            }}>
              {userName.charAt(0).toUpperCase()}
            </div>
            {sidebarOpen && (
              <div style={{ overflow: "hidden" }}>
                <p style={{ fontWeight: "600", color: "#1e293b" }}>{userName}</p>
                <p style={{ fontSize: "0.8em", color: "#64748b" }}>Premium User</p>
              </div>
            )}
          </div>

          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              width: "100%",
              padding: "12px 20px",
              background: "#f9f0f0",
              border: "none",
              borderRadius: "10px",
              color: "#dc2626",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseOver={(e) => e.target.style.background = "#fee2e2"}
            onMouseOut={(e) => e.target.style.background = "#fef2f2"}
          >
            <LogOut size={18} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        marginLeft: sidebarOpen ? "260px" : "80px",
        flex: 1,
        transition: "all 0.3s",
        minHeight: "100vh"
      }}>
        {/* Top Bar */}
        <div style={{
          background: "white",
          padding: "20px 30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          position: "sticky",
          top: 0,
          zIndex: 50
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "8px",
                borderRadius: "8px",
                color: "#64748b"
              }}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h1 style={{ fontSize: "1.5em", fontWeight: "bold", color: "#1e293b" }}>
              {menuItems.find(item => item.id === activePage)?.label || "Dashboard"}
            </h1>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{
              padding: "8px 16px",
              background: "#f1f5ff",
              borderRadius: "20px",
              color: "#667eea",
              fontWeight: "500",
              fontSize: "0.9em"
            }}>
              🎯 Interview Ready Score: 78%
            </div>
            <div style={{ position: "relative" }}>
              <div style={{
                width: "10px",
                height: "10px",
                background: "#10b981",
                borderRadius: "50%",
                position: "absolute",
                top: "0",
                right: "0",
                border: "2px solid white"
              }}></div>
              <div style={{
                width: "40px",
                height: "40px",
                background: "#f1f5f9",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#64748b"
              }}>
                <Settings size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div style={{ padding: "30px" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

// Component: Dashboard Overview
const DashboardOverview = () => {
  const stats = [
    { label: "Resume Score", value: "85/100", change: "+5%", icon: <FileText />, color: "#8b5cf6" },
    { label: "Interviews Completed", value: "12", change: "+3", icon: <Video />, color: "#10b981" },
    { label: "Avg. Feedback Score", value: "78/100", change: "+8%", icon: <BarChart />, color: "#f59e0b" },
    { label: "Skills Improved", value: "8", change: "+2", icon: <Award />, color: "#ef4444" },
  ];

  const upcomingInterviews = [
    { role: "Frontend Developer", company: "Tech Corp", date: "Tomorrow, 10:00 AM", status: "Scheduled" },
    { role: "Full Stack Engineer", company: "StartupXYZ", date: "Dec 15, 2:30 PM", status: "Pending" },
  ];

  return (
    <div>
      {/* Welcome Banner */}
      <div style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "15px",
        padding: "30px",
        color: "white",
        marginBottom: "30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <h2 style={{ fontSize: "1.8em", fontWeight: "bold", marginBottom: "10px" }}>
            Welcome back, {localStorage.getItem("userName") || "User"}! 👋
          </h2>
          <p style={{ opacity: 0.9, maxWidth: "600px" }}>
            Your interview readiness has improved by 15% this week. Keep practicing to ace your next interview!
          </p>
        </div>
        <button style={{
          padding: "12px 24px",
          background: "white",
          color: "#667eea",
          border: "none",
          borderRadius: "10px",
          fontWeight: "bold",
          cursor: "pointer",
          transition: "all 0.3s"
        }}
        onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
        onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
        >
          Start Practice Session
        </button>
      </div>

      {/* Stats Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
        marginBottom: "30px"
      }}>
        {stats.map((stat, idx) => (
          <div key={idx} style={{
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            transition: "all 0.3s"
          }}
          onMouseOver={(e) => e.target.style.transform = "translateY(-5px)"}
          onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: stat.color + "20",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: stat.color
              }}>
                {stat.icon}
              </div>
              <span style={{
                padding: "4px 12px",
                background: "#10b98120",
                color: "#10b981",
                borderRadius: "20px",
                fontSize: "0.85em",
                fontWeight: "500"
              }}>
                {stat.change}
              </span>
            </div>
            <h3 style={{ fontSize: "2em", fontWeight: "bold", color: "#1e293b", marginBottom: "5px" }}>
              {stat.value}
            </h3>
            <p style={{ color: "#64748b" }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px" }}>
        {/* Left Column */}
        <div>
          {/* Upcoming Interviews */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: "30px"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b" }}>Upcoming Interviews</h3>
              <button style={{
                padding: "8px 16px",
                background: "#f1f5ff",
                color: "#667eea",
                border: "none",
                borderRadius: "8px",
                fontWeight: "500",
                cursor: "pointer"
              }}>
                View All
              </button>
            </div>
            
            {upcomingInterviews.map((interview, idx) => (
              <div key={idx} style={{
                padding: "20px",
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                marginBottom: "15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all 0.3s"
              }}
              onMouseOver={(e) => e.target.style.borderColor = "#c7d2fe"}
              onMouseOut={(e) => e.target.style.borderColor = "#e5e7eb"}
              >
                <div>
                  <h4 style={{ fontWeight: "600", color: "#1e293b", marginBottom: "5px" }}>{interview.role}</h4>
                  <p style={{ color: "#64748b", fontSize: "0.9em", marginBottom: "5px" }}>{interview.company}</p>
                  <p style={{ color: "#6b7280", fontSize: "0.85em" }}>{interview.date}</p>
                </div>
                <div style={{
                  padding: "6px 12px",
                  background: interview.status === "Scheduled" ? "#10b98120" : "#f59e0b20",
                  color: interview.status === "Scheduled" ? "#10b981" : "#f59e0b",
                  borderRadius: "20px",
                  fontSize: "0.85em",
                  fontWeight: "500"
                }}>
                  {interview.status}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "20px" }}>Quick Actions</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "15px" }}>
              {[
                { icon: <Upload />, label: "Upload Resume", color: "#8b5cf6" },
                { icon: <Video />, label: "Mock Interview", color: "#10b981" },
                { icon: <FileText />, label: "View Reports", color: "#f59e0b" },
                { icon: <Briefcase />, label: "Skill Practice", color: "#3b82f6" },
              ].map((action, idx) => (
                <button key={idx} style={{
                  padding: "20px",
                  background: action.color + "10",
                  border: "1px solid " + action.color + "30",
                  borderRadius: "10px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                  transition: "all 0.3s"
                }}
                onMouseOver={(e) => e.target.style.transform = "translateY(-3px)"}
                onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
                >
                  <div style={{ color: action.color }}>{action.icon}</div>
                  <span style={{ fontWeight: "500", color: "#1e293b" }}>{action.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Progress */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: "30px"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "20px" }}>Your Progress</h3>
            {[
              { skill: "Technical Skills", progress: 85, color: "#8b5cf6" },
              { skill: "Communication", progress: 70, color: "#10b981" },
              { skill: "Problem Solving", progress: 90, color: "#f59e0b" },
              { skill: "Confidence", progress: 65, color: "#3b82f6" },
            ].map((item, idx) => (
              <div key={idx} style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ color: "#64748b" }}>{item.skill}</span>
                  <span style={{ fontWeight: "600", color: "#1e293b" }}>{item.progress}%</span>
                </div>
                <div style={{
                  width: "100%",
                  height: "8px",
                  background: "#f1f5f9",
                  borderRadius: "4px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${item.progress}%`,
                    height: "100%",
                    background: item.color,
                    borderRadius: "4px",
                    transition: "width 1s ease-in-out"
                  }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "20px" }}>Recent Activity</h3>
            {[
              { action: "Completed mock interview", time: "2 hours ago", icon: "🎯" },
              { action: "Resume score improved", time: "Yesterday", icon: "📈" },
              { action: "New skill added", time: "2 days ago", icon: "🎓" },
              { action: "Feedback reviewed", time: "3 days ago", icon: "📝" },
            ].map((activity, idx) => (
              <div key={idx} style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 0",
                borderBottom: idx < 3 ? "1px solid #f1f5f9" : "none"
              }}>
                <div style={{
                  width: "40px",
                  height: "40px",
                  background: "#f8fafc",
                  borderRadius: "10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.2em"
                }}>
                  {activity.icon}
                </div>
                <div>
                  <p style={{ fontWeight: "500", color: "#1e293b", marginBottom: "2px" }}>{activity.action}</p>
                  <p style={{ color: "#94a3b8", fontSize: "0.85em" }}>{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Component: Resume Analyzer
const ResumeAnalyzer = () => {
  const [resumeScore, setResumeScore] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      // Simulate AI analysis
      setTimeout(() => {
        const score = Math.floor(70 + Math.random() * 25);
        setResumeScore(score);
      }, 1500);
    }
  };

  const improvements = [
    "Add quantifiable achievements (e.g., 'Improved performance by 30%')",
    "Include more technical keywords from job descriptions",
    "Add links to your portfolio or GitHub projects",
    "Keep resume to 1-2 pages maximum",
    "Use stronger action verbs (Led, Developed, Implemented)",
  ];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <div>
          <h2 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>Resume Analyzer</h2>
          <p style={{ color: "#64748b" }}>Upload your resume for AI-powered analysis and improvement suggestions</p>
        </div>
        {resumeScore && (
          <div style={{
            padding: "15px 25px",
            background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
            borderRadius: "12px",
            color: "white",
            textAlign: "center"
          }}>
            <div style={{ fontSize: "0.9em", opacity: 0.9 }}>Current Score</div>
            <div style={{ fontSize: "2.5em", fontWeight: "bold" }}>{resumeScore}/100</div>
          </div>
        )}
      </div>

      {/* Upload Area */}
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "40px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        marginBottom: "30px",
        textAlign: "center"
      }}>
        <div style={{
          width: "80px",
          height: "80px",
          background: "#f1f5ff",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          color: "#667eea"
        }}>
          <Upload size={32} />
        </div>
        
        <h3 style={{ fontSize: "1.5em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>
          {uploadedFile ? "Resume Uploaded!" : "Upload Your Resume"}
        </h3>
        
        <p style={{ color: "#64748b", marginBottom: "25px", maxWidth: "500px", margin: "0 auto" }}>
          {uploadedFile 
            ? `File: ${uploadedFile.name} - ${(uploadedFile.size / 1024).toFixed(1)}KB`
            : "Support PDF, DOC, DOCX files up to 5MB"
          }
        </p>

        <div style={{ position: "relative", display: "inline-block" }}>
          <input
            type="file"
            id="resume-upload"
            onChange={handleFileUpload}
            accept=".pdf,.doc,.docx"
            style={{ display: "none" }}
          />
          <label htmlFor="resume-upload" style={{
            padding: "14px 32px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            transition: "all 0.3s"
          }}
          onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
          onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
          >
            <Upload size={20} />
            {uploadedFile ? "Upload Another" : "Choose File"}
          </label>
        </div>

        {resumeScore === null && uploadedFile && (
          <div style={{ marginTop: "20px", color: "#f59e0b" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
              <div style={{ width: "20px", height: "20px", border: "3px solid #f59e0b", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 1s linear infinite" }}></div>
              Analyzing your resume with AI...
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      {resumeScore !== null && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}>
          {/* Left Column - Score Breakdown */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Score Breakdown</h3>
            
            {[
              { category: "Content & Relevance", score: Math.min(100, resumeScore + 5), color: "#8b5cf6" },
              { category: "Format & Structure", score: Math.min(100, resumeScore - 10), color: "#10b981" },
              { category: "Keywords & ATS", score: Math.min(100, resumeScore + 15), color: "#f59e0b" },
              { category: "Achievements", score: Math.min(100, resumeScore - 5), color: "#3b82f6" },
            ].map((item, idx) => (
              <div key={idx} style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ color: "#64748b" }}>{item.category}</span>
                  <span style={{ fontWeight: "600", color: "#1e293b" }}>{item.score}/100</span>
                </div>
                <div style={{
                  width: "100%",
                  height: "8px",
                  background: "#f1f5f9",
                  borderRadius: "4px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${item.score}%`,
                    height: "100%",
                    background: item.color,
                    borderRadius: "4px"
                  }}></div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Suggestions */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Improvement Suggestions</h3>
            
            <div style={{ marginBottom: "20px" }}>
              <div style={{
                padding: "15px",
                background: resumeScore >= 80 ? "#10b98110" : resumeScore >= 60 ? "#f59e0b10" : "#ef444410",
                borderRadius: "10px",
                borderLeft: `4px solid ${resumeScore >= 80 ? "#10b981" : resumeScore >= 60 ? "#f59e0b" : "#ef4444"}`,
                marginBottom: "20px"
              }}>
                <p style={{ fontWeight: "500", color: "#1e293b", marginBottom: "5px" }}>
                  {resumeScore >= 80 ? "Excellent Resume! 🎉" : 
                   resumeScore >= 60 ? "Good, but can be improved 👍" : 
                   "Needs significant improvement ⚠️"}
                </p>
                <p style={{ color: "#64748b", fontSize: "0.95em" }}>
                  {resumeScore >= 80 ? "Your resume is well-optimized for ATS and recruiters." :
                   resumeScore >= 60 ? "Your resume is decent but could be more competitive." :
                   "Consider significant revisions to improve your chances."}
                </p>
              </div>
            </div>

            <div>
              <h4 style={{ color: "#64748b", marginBottom: "15px", fontWeight: "500" }}>Key Recommendations:</h4>
              <ul style={{ paddingLeft: "20px" }}>
                {improvements.map((improvement, idx) => (
                  <li key={idx} style={{ marginBottom: "12px", color: "#475569", display: "flex", alignItems: "flex-start", gap: "10px" }}>
                    <CheckCircle size={18} color="#10b981" style={{ flexShrink: 0, marginTop: "2px" }} />
                    {improvement}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Component: Skill Roadmap
const SkillRoadmap = () => {
  const [selectedTrack, setSelectedTrack] = useState("frontend");

  const tracks = {
    frontend: {
      name: "Frontend Development",
      skills: [
        { name: "Advanced React & TypeScript", level: "Intermediate", progress: 65 },
        { name: "State Management (Redux)", level: "Beginner", progress: 40 },
        { name: "Next.js & SSR", level: "Beginner", progress: 30 },
        { name: "Testing (Jest, React Testing)", level: "Intermediate", progress: 70 },
        { name: "Performance Optimization", level: "Beginner", progress: 25 },
      ]
    },
    backend: {
      name: "Backend Development",
      skills: [
        { name: "Node.js & Express", level: "Intermediate", progress: 60 },
        { name: "Database Design", level: "Intermediate", progress: 55 },
        { name: "API Design & Security", level: "Beginner", progress: 35 },
        { name: "Cloud Deployment", level: "Beginner", progress: 20 },
        { name: "Microservices", level: "Beginner", progress: 15 },
      ]
    }
  };

  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>Skill Roadmap</h2>
        <p style={{ color: "#64748b" }}>Personalized learning path based on your career goals</p>
      </div>

      {/* Track Selection */}
      <div style={{
        display: "flex",
        gap: "15px",
        marginBottom: "30px",
        flexWrap: "wrap"
      }}>
        {Object.keys(tracks).map((trackId) => (
          <button
            key={trackId}
            onClick={() => setSelectedTrack(trackId)}
            style={{
              padding: "15px 25px",
              background: selectedTrack === trackId ? "#667eea" : "white",
              color: selectedTrack === trackId ? "white" : "#64748b",
              border: "none",
              borderRadius: "10px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.3s",
              boxShadow: selectedTrack === trackId ? "0 4px 15px rgba(102, 126, 234, 0.3)" : "0 2px 5px rgba(0,0,0,0.05)"
            }}
            onMouseOver={(e) => {
              if (selectedTrack !== trackId) {
                e.target.style.background = "#f1f5ff";
                e.target.style.color = "#667eea";
              }
            }}
            onMouseOut={(e) => {
              if (selectedTrack !== trackId) {
                e.target.style.background = "white";
                e.target.style.color = "#64748b";
              }
            }}
          >
            {tracks[trackId].name}
          </button>
        ))}
      </div>

      {/* Roadmap */}
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        marginBottom: "30px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
          <div>
            <h3 style={{ fontSize: "1.5em", fontWeight: "bold", color: "#1e293b", marginBottom: "5px" }}>
              {tracks[selectedTrack].name} Roadmap
            </h3>
            <p style={{ color: "#64748b" }}>Master these skills to advance your career</p>
          </div>
          <div style={{
            padding: "10px 20px",
            background: "#f1f5ff",
            color: "#667eea",
            borderRadius: "20px",
            fontWeight: "500"
          }}>
            {Math.floor(tracks[selectedTrack].skills.reduce((acc, skill) => acc + skill.progress, 0) / tracks[selectedTrack].skills.length)}% Complete
          </div>
        </div>

        <div>
          {tracks[selectedTrack].skills.map((skill, idx) => (
            <div key={idx} style={{
              display: "flex",
              alignItems: "center",
              padding: "20px",
              borderBottom: idx < tracks[selectedTrack].skills.length - 1 ? "1px solid #f1f5f9" : "none",
              gap: "20px"
            }}>
              <div style={{
                width: "40px",
                height: "40px",
                background: "#f1f5ff",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#667eea",
                fontWeight: "bold",
                fontSize: "1.2em"
              }}>
                {idx + 1}
              </div>
              
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <h4 style={{ fontWeight: "600", color: "#1e293b" }}>{skill.name}</h4>
                  <span style={{
                    padding: "4px 12px",
                    background: skill.level === "Beginner" ? "#fef3c7" : 
                               skill.level === "Intermediate" ? "#dbeafe" : "#dcfce7",
                    color: skill.level === "Beginner" ? "#d97706" : 
                           skill.level === "Intermediate" ? "#1d4ed8" : "#059669",
                    borderRadius: "20px",
                    fontSize: "0.85em",
                    fontWeight: "500"
                  }}>
                    {skill.level}
                  </span>
                </div>
                
                <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      width: "100%",
                      height: "8px",
                      background: "#f1f5f9",
                      borderRadius: "4px",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${skill.progress}%`,
                        height: "100%",
                        background: skill.progress < 30 ? "#ef4444" : 
                                   skill.progress < 60 ? "#f59e0b" : "#10b981",
                        borderRadius: "4px",
                        transition: "width 1s ease-in-out"
                      }}></div>
                    </div>
                  </div>
                  <span style={{ fontWeight: "600", color: "#1e293b", minWidth: "50px" }}>{skill.progress}%</span>
                </div>
              </div>

              <button style={{
                padding: "8px 16px",
                background: "#f1f5ff",
                color: "#667eea",
                border: "none",
                borderRadius: "8px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "all 0.3s",
                fontSize: "0.9em"
              }}
              onMouseOver={(e) => e.target.style.background = "#e0e7ff"}
              onMouseOut={(e) => e.target.style.background = "#f1f5ff"}
              >
                Start Learning
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}>
        <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Recommended Resources</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {[
            { title: "React Documentation", type: "Official Docs", duration: "10 hours", color: "#61dafb" },
            { title: "Frontend Masters", type: "Video Course", duration: "40 hours", color: "#8b5cf6" },
            { title: "MDN Web Docs", type: "Reference", duration: "Self-paced", color: "#f59e0b" },
            { title: "Codecademy Pro", type: "Interactive", duration: "30 hours", color: "#10b981" },
          ].map((resource, idx) => (
            <div key={idx} style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "10px",
              borderLeft: `4px solid ${resource.color}`,
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-3px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
            >
              <h4 style={{ fontWeight: "600", color: "#1e293b", marginBottom: "8px" }}>{resource.title}</h4>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#64748b", fontSize: "0.9em" }}>{resource.type}</span>
                <span style={{
                  padding: "4px 12px",
                  background: "#e0e7ff",
                  color: "#667eea",
                  borderRadius: "20px",
                  fontSize: "0.85em",
                  fontWeight: "500"
                }}>
                  {resource.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Component: AI Interview (Simplified for now)
const AIInterview = () => {
  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>AI HR Interview</h2>
        <p style={{ color: "#64748b" }}>Practice with realistic AI-powered interviews</p>
      </div>

      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "40px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        textAlign: "center",
        marginBottom: "30px"
      }}>
        <div style={{
          width: "100px",
          height: "100px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 25px",
          color: "white"
        }}>
          <Video size={40} />
        </div>
        
        <h3 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "15px" }}>
          Coming Soon!
        </h3>
        
        <p style={{ color: "#64748b", marginBottom: "30px", maxWidth: "500px", margin: "0 auto", lineHeight: "1.6" }}>
          We're working on an advanced AI interview system with voice recognition, emotion detection, 
          and real-time feedback. This feature will be available in the next update!
        </p>

        <div style={{
          padding: "20px",
          background: "#f1f5ff",
          borderRadius: "10px",
          display: "inline-block",
          marginBottom: "30px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#667eea", fontWeight: "500" }}>
            <Mic size={20} />
            <span>Voice Recognition</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#667eea", fontWeight: "500", margin: "10px 0" }}>
            <Camera size={20} />
            <span>Emotion Analysis</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#667eea", fontWeight: "500" }}>
            <MessageSquare size={20} />
            <span>Real-time Feedback</span>
          </div>
        </div>

        <button style={{
          padding: "15px 40px",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          border: "none",
          borderRadius: "10px",
          fontWeight: "bold",
          fontSize: "1.1em",
          cursor: "pointer",
          transition: "all 0.3s",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          margin: "0 auto"
        }}
        onMouseOver={(e) => e.target.style.transform = "translateY(-3px)"}
        onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
        disabled
        >
          <Video size={20} />
          Launch AI Interview (Coming Soon)
        </button>
      </div>

      {/* Preparation Tips */}
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}>
        <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Prepare for Your Interview</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {[
            { tip: "Research the company and role thoroughly", icon: "🔍" },
            { tip: "Practice common behavioral questions", icon: "💬" },
            { tip: "Prepare 2-3 questions to ask the interviewer", icon: "❓" },
            { tip: "Review your resume and be ready to discuss any point", icon: "📄" },
            { tip: "Dress professionally and test your equipment", icon: "👔" },
            { tip: "Prepare specific examples using the STAR method", icon: "⭐" },
          ].map((item, idx) => (
            <div key={idx} style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "10px",
              display: "flex",
              alignItems: "flex-start",
              gap: "15px",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-3px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
            >
              <div style={{
                width: "40px",
                height: "40px",
                background: "#e0e7ff",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.2em",
                flexShrink: 0
              }}>
                {item.icon}
              </div>
              <p style={{ color: "#475569", fontWeight: "500", lineHeight: "1.5" }}>{item.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Component: Feedback Reports
const FeedbackReports = () => {
  const reports = [
    { id: 1, date: "Dec 10, 2024", role: "Frontend Developer", score: 85, duration: "25 min", status: "Completed" },
    { id: 2, date: "Dec 5, 2024", role: "React Developer", score: 72, duration: "30 min", status: "Completed" },
    { id: 3, date: "Nov 28, 2024", role: "Full Stack Engineer", score: 68, duration: "35 min", status: "Completed" },
    { id: 4, date: "Nov 20, 2024", role: "JavaScript Developer", score: 90, duration: "28 min", status: "Completed" },
  ];

  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>Feedback Reports</h2>
        <p style={{ color: "#64748b" }}>View your past interview performances and improvement areas</p>
      </div>

      {/* Stats Summary */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
        marginBottom: "30px"
      }}>
        {[
          { label: "Total Interviews", value: "12", change: "+4", color: "#8b5cf6" },
          { label: "Average Score", value: "78.7/100", change: "+8.2%", color: "#10b981" },
          { label: "Best Score", value: "94/100", change: "Frontend", color: "#f59e0b" },
          { label: "Improvement", value: "15.5%", change: "Last 30 days", color: "#3b82f6" },
        ].map((stat, idx) => (
          <div key={idx} style={{
            background: "white",
            borderRadius: "15px",
            padding: "25px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            transition: "all 0.3s"
          }}
          onMouseOver={(e) => e.target.style.transform = "translateY(-5px)"}
          onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: stat.color + "20",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: stat.color,
                fontSize: "1.5em"
              }}>
                {["📊", "🎯", "🏆", "📈"][idx]}
              </div>
            </div>
            <h3 style={{ fontSize: "2em", fontWeight: "bold", color: "#1e293b", marginBottom: "5px" }}>
              {stat.value}
            </h3>
            <p style={{ color: "#64748b", marginBottom: "5px" }}>{stat.label}</p>
            <p style={{ color: stat.color, fontSize: "0.9em", fontWeight: "500" }}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Reports Table */}
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        marginBottom: "30px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "25px" }}>
          <h3 style={{ fontSize: "1.5em", fontWeight: "bold", color: "#1e293b" }}>Recent Interviews</h3>
          <button style={{
            padding: "10px 20px",
            background: "#f1f5ff",
            color: "#667eea",
            border: "none",
            borderRadius: "8px",
            fontWeight: "500",
            cursor: "pointer",
            transition: "all 0.3s"
          }}
          onMouseOver={(e) => e.target.style.background = "#e0e7ff"}
          onMouseOut={(e) => e.target.style.background = "#f1f5ff"}
          >
            Export All Reports
          </button>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #f1f5f9" }}>
                <th style={{ textAlign: "left", padding: "15px", color: "#64748b", fontWeight: "500" }}>Date</th>
                <th style={{ textAlign: "left", padding: "15px", color: "#64748b", fontWeight: "500" }}>Role</th>
                <th style={{ textAlign: "left", padding: "15px", color: "#64748b", fontWeight: "500" }}>Score</th>
                <th style={{ textAlign: "left", padding: "15px", color: "#64748b", fontWeight: "500" }}>Duration</th>
                <th style={{ textAlign: "left", padding: "15px", color: "#64748b", fontWeight: "500" }}>Status</th>
                <th style={{ textAlign: "left", padding: "15px", color: "#64748b", fontWeight: "500" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((report) => (
                <tr key={report.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "15px", color: "#475569" }}>{report.date}</td>
                  <td style={{ padding: "15px", color: "#1e293b", fontWeight: "500" }}>{report.role}</td>
                  <td style={{ padding: "15px" }}>
                    <div style={{
                      padding: "6px 12px",
                      background: report.score >= 80 ? "#10b98120" : report.score >= 70 ? "#f59e0b20" : "#ef444420",
                      color: report.score >= 80 ? "#10b981" : report.score >= 70 ? "#f59e0b" : "#ef4444",
                      borderRadius: "20px",
                      display: "inline-block",
                      fontWeight: "600"
                    }}>
                      {report.score}/100
                    </div>
                  </td>
                  <td style={{ padding: "15px", color: "#475569" }}>{report.duration}</td>
                  <td style={{ padding: "15px" }}>
                    <div style={{
                      padding: "6px 12px",
                      background: "#10b98120",
                      color: "#10b981",
                      borderRadius: "20px",
                      display: "inline-block",
                      fontSize: "0.85em",
                      fontWeight: "500"
                    }}>
                      {report.status}
                    </div>
                  </td>
                  <td style={{ padding: "15px" }}>
                    <button style={{
                      padding: "8px 16px",
                      background: "#f1f5ff",
                      color: "#667eea",
                      border: "none",
                      borderRadius: "6px",
                      fontWeight: "500",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      fontSize: "0.9em"
                    }}
                    onMouseOver={(e) => e.target.style.background = "#e0e7ff"}
                    onMouseOut={(e) => e.target.style.background = "#f1f5ff"}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Improvement Areas */}
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "30px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
      }}>
        <h3 style={{ fontSize: "1.5em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Key Improvement Areas</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          {[
            { area: "Technical Depth", priority: "High", progress: 65, description: "Go deeper into framework internals" },
            { area: "Communication Clarity", priority: "Medium", progress: 75, description: "Simplify technical explanations" },
            { area: "Problem Solving", priority: "High", progress: 80, description: "Practice algorithm questions" },
            { area: "Confidence", priority: "Medium", progress: 70, description: "Practice speaking clearly and slowly" },
          ].map((item, idx) => (
            <div key={idx} style={{
              padding: "20px",
              background: "#f8fafc",
              borderRadius: "10px",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => e.target.style.transform = "translateY(-3px)"}
            onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                <h4 style={{ fontWeight: "600", color: "#1e293b" }}>{item.area}</h4>
                <span style={{
                  padding: "4px 12px",
                  background: item.priority === "High" ? "#fee2e2" : "#fef3c7",
                  color: item.priority === "High" ? "#dc2626" : "#d97706",
                  borderRadius: "20px",
                  fontSize: "0.85em",
                  fontWeight: "500"
                }}>
                  {item.priority} Priority
                </span>
              </div>
              
              <div style={{ marginBottom: "15px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                  <span style={{ color: "#64748b", fontSize: "0.9em" }}>Progress</span>
                  <span style={{ fontWeight: "600", color: "#1e293b" }}>{item.progress}%</span>
                </div>
                <div style={{
                  width: "100%",
                  height: "8px",
                  background: "#f1f5f9",
                  borderRadius: "4px",
                  overflow: "hidden"
                }}>
                  <div style={{
                    width: `${item.progress}%`,
                    height: "100%",
                    background: item.progress >= 80 ? "#10b981" : item.progress >= 60 ? "#f59e0b" : "#ef4444",
                    borderRadius: "4px"
                  }}></div>
                </div>
              </div>
              
              <p style={{ color: "#64748b", fontSize: "0.9em" }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Component: Profile Settings
const ProfileSettings = () => {
  const [profile, setProfile] = useState({
    name: localStorage.getItem("userName") || "Muhammad Hasham",
    email: localStorage.getItem("userEmail") || "F2022266384@umt.edu.pk",
    phone: "+92 3067092189",
    jobTitle: "Frontend Developer",
    experience: "3 years",
    notifications: true,
    emailUpdates: true,
  });

  const handleSave = () => {
    localStorage.setItem("userName", profile.name);
    localStorage.setItem("userEmail", profile.email);
    alert("Profile saved successfully!");
  };

  return (
    <div>
      <div style={{ marginBottom: "30px" }}>
        <h2 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>Profile Settings</h2>
        <p style={{ color: "#64748b" }}>Manage your account and preferences</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "30px" }}>
        {/* Left Column - Profile Info */}
        <div>
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            textAlign: "center"
          }}>
            <div style={{
              width: "100px",
              height: "100px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px",
              color: "white",
              fontWeight: "bold",
              fontSize: "2em"
            }}>
              {profile.name.charAt(0).toUpperCase()}
            </div>
            
            <h3 style={{ fontSize: "1.5em", fontWeight: "bold", color: "#1e293b", marginBottom: "5px" }}>
              {profile.name}
            </h3>
            <p style={{ color: "#64748b", marginBottom: "20px" }}>{profile.jobTitle}</p>
            
            <div style={{
              padding: "15px",
              background: "#f1f5ff",
              borderRadius: "10px",
              marginBottom: "20px",
              textAlign: "left"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <span style={{ color: "#64748b" }}>Member Since</span>
                <span style={{ fontWeight: "500" }}>Nov 2024</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                <span style={{ color: "#64748b" }}>Plan</span>
                <span style={{ fontWeight: "500", color: "#8b5cf6" }}>Premium</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Interviews Completed</span>
                <span style={{ fontWeight: "500" }}>12</span>
              </div>
            </div>

            <button style={{
              width: "100%",
              padding: "12px",
              background: "#f1f5ff",
              color: "#667eea",
              border: "none",
              borderRadius: "10px",
              fontWeight: "500",
              cursor: "pointer",
              transition: "all 0.3s",
              marginBottom: "15px"
            }}
            onMouseOver={(e) => e.target.style.background = "#e0e7ff"}
            onMouseOut={(e) => e.target.style.background = "#f1f5ff"}
            >
              Upgrade Plan
            </button>
          </div>
        </div>

        {/* Right Column - Edit Form */}
        <div>
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: "30px"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Edit Profile</h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
              <div>
                <label style={{ display: "block", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "2px solid #e5e7eb",
                    borderRadius: "10px",
                    fontSize: "1em",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "2px solid #e5e7eb",
                    borderRadius: "10px",
                    fontSize: "1em",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "2px solid #e5e7eb",
                    borderRadius: "10px",
                    fontSize: "1em",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>
              
              <div>
                <label style={{ display: "block", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>
                  Job Title
                </label>
                <input
                  type="text"
                  value={profile.jobTitle}
                  onChange={(e) => setProfile({...profile, jobTitle: e.target.value})}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "2px solid #e5e7eb",
                    borderRadius: "10px",
                    fontSize: "1em",
                    transition: "all 0.3s"
                  }}
                  onFocus={(e) => e.target.style.borderColor = "#667eea"}
                  onBlur={(e) => e.target.style.borderColor = "#e5e7eb"}
                />
              </div>
            </div>

            <div style={{ marginBottom: "30px" }}>
              <label style={{ display: "block", marginBottom: "8px", color: "#475569", fontWeight: "500" }}>
                Experience Level
              </label>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                {["Entry Level", "Junior", "Mid Level", "Senior", "Lead"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setProfile({...profile, experience: level})}
                    style={{
                      padding: "8px 16px",
                      background: profile.experience === level ? "#667eea" : "#f1f5f9",
                      color: profile.experience === level ? "white" : "#475569",
                      border: "none",
                      borderRadius: "20px",
                      cursor: "pointer",
                      transition: "all 0.3s"
                    }}
                    onMouseOver={(e) => {
                      if (profile.experience !== level) {
                        e.target.style.background = "#e5e7eb";
                      }
                    }}
                    onMouseOut={(e) => {
                      if (profile.experience !== level) {
                        e.target.style.background = "#f1f5f9";
                      }
                    }}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "15px" }}>
              <button style={{
                padding: "12px 24px",
                background: "#f1f5f9",
                color: "#475569",
                border: "none",
                borderRadius: "10px",
                fontWeight: "500",
                cursor: "pointer",
                transition: "all 0.3s"
              }}
              onMouseOver={(e) => e.target.style.background = "#e5e7eb"}
              onMouseOut={(e) => e.target.style.background = "#f1f5f9"}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                style={{
                  padding: "12px 24px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "500",
                  cursor: "pointer",
                  transition: "all 0.3s"
                }}
                onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
                onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
              >
                Save Changes
              </button>
            </div>
          </div>

          {/* Preferences */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "25px" }}>Preferences</h3>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", paddingBottom: "20px", borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <h4 style={{ fontWeight: "600", color: "#1e293b", marginBottom: "5px" }}>Push Notifications</h4>
                <p style={{ color: "#64748b", fontSize: "0.9em" }}>Receive notifications for interviews and updates</p>
              </div>
              <div style={{
                width: "50px",
                height: "26px",
                background: profile.notifications ? "#10b981" : "#e5e7eb",
                borderRadius: "13px",
                position: "relative",
                cursor: "pointer",
                transition: "all 0.3s"
              }}
              onClick={() => setProfile({...profile, notifications: !profile.notifications})}
              >
                <div style={{
                  width: "22px",
                  height: "22px",
                  background: "white",
                  borderRadius: "50%",
                  position: "absolute",
                  top: "2px",
                  left: profile.notifications ? "26px" : "2px",
                  transition: "all 0.3s",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                }}></div>
              </div>
            </div>
            
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h4 style={{ fontWeight: "600", color: "#1e293b", marginBottom: "5px" }}>Email Updates</h4>
                <p style={{ color: "#64748b", fontSize: "0.9em" }}>Receive weekly progress reports via email</p>
              </div>
              <div style={{
                width: "50px",
                height: "26px",
                background: profile.emailUpdates ? "#10b981" : "#e5e7eb",
                borderRadius: "13px",
                position: "relative",
                cursor: "pointer",
                transition: "all 0.3s"
              }}
              onClick={() => setProfile({...profile, emailUpdates: !profile.emailUpdates})}
              >
                <div style={{
                  width: "22px",
                  height: "22px",
                  background: "white",
                  borderRadius: "50%",
                  position: "absolute",
                  top: "2px",
                  left: profile.emailUpdates ? "26px" : "2px",
                  transition: "all 0.3s",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component with Routing
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard/jobs" element={
  <ProtectedRoute>
    <DashboardLayout activePage="jobs">
      <JobBoard />
    </DashboardLayout>
  </ProtectedRoute>
} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <DashboardLayout activePage="overview">
              <DashboardOverview />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/resume" element={
          <ProtectedRoute>
            <DashboardLayout activePage="resume">
              <ResumeAnalyzer />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/roadmap" element={
          <ProtectedRoute>
            <DashboardLayout activePage="roadmap">
              <SkillRoadmap />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/interview" element={
          <ProtectedRoute>
            <DashboardLayout activePage="interview">
              <AIInterview />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/feedback" element={
          <ProtectedRoute>
            <DashboardLayout activePage="feedback">
              <FeedbackReports />
            </DashboardLayout>
          </ProtectedRoute>
        } />
        
        <Route path="/dashboard/profile" element={
          <ProtectedRoute>
            <DashboardLayout activePage="profile">
              <ProfileSettings />
            </DashboardLayout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

// JobBoard Component - Paste this before the last line of App.jsx
const JobBoard = () => {
  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Frontend Developer",
      company: "Tech Corp",
      location: "Karachi, Remote",
      salary: "Rs 150,000 - 200,000",
      type: "Full-time",
      posted: "2 hours ago",
      description: "Looking for React expert with 3+ years experience",
      skills: ["React", "TypeScript", "Next.js", "Tailwind"],
      applicants: 24,
      urgent: true
    },
    {
      id: 2,
      title: "Full Stack Engineer",
      company: "StartupXYZ",
      location: "Lahore",
      salary: "Rs 200,000 - 300,000",
      type: "Full-time",
      posted: "1 day ago",
      description: "Node.js + React full stack developer needed",
      skills: ["Node.js", "React", "MongoDB", "AWS"],
      applicants: 18,
      urgent: false
    },
    {
      id: 3,
      title: "UI/UX Designer",
      company: "DesignStudio",
      location: "Islamabad, Hybrid",
      salary: "Rs 120,000 - 180,000",
      type: "Contract",
      posted: "3 days ago",
      description: "Creative designer with Figma expertise",
      skills: ["Figma", "Adobe XD", "UI/UX", "Prototyping"],
      applicants: 12,
      urgent: true
    }
  ]);

  const [userPosts, setUserPosts] = useState([
    {
      id: 1,
      user: "Ammar Ahmed",
      role: "Senior Developer",
      company: "Tech Solutions",
      content: "We're hiring! Looking for a React developer with GraphQL experience. Remote position available.",
      time: "4 hours ago",
      likes: 24,
      comments: 8,
      type: "hiring"
    },
    {
      id: 2,
      user: "Rafia Naeem",
      role: "HR Manager",
      company: "Innovate Inc",
      content: "Exciting opportunity for fresh graduates! Our internship program starts next month.",
      time: "1 day ago",
      likes: 45,
      comments: 15,
      type: "announcement"
    }
  ]);

  const [newPost, setNewPost] = useState("");
  const [jobFilters, setJobFilters] = useState({
    location: "",
    type: "",
    remote: false
  });

  const [appliedJobs, setAppliedJobs] = useState([]);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New job matching your skills: Frontend Developer at Tech Corp", time: "10 min ago", read: false },
    { id: 2, message: "Your application was viewed by Tech Corp", time: "2 hours ago", read: false },
    { id: 3, message: "Skill match found: 5 new React jobs available", time: "1 day ago", read: true }
  ]);

  const handleApplyJob = (jobId) => {
    if (!appliedJobs.includes(jobId)) {
      setAppliedJobs([...appliedJobs, jobId]);
      setNotifications(prev => [{
        id: Date.now(),
        message: `Application submitted for ${jobs.find(j => j.id === jobId)?.title} position`,
        time: "Just now",
        read: false
      }, ...prev]);
      alert("Application submitted successfully!");
    }
  };

  const handleCreatePost = () => {
    if (newPost.trim()) {
      const newUserPost = {
        id: Date.now(),
        user: "You",
        role: "User",
        company: "Nexus AI",
        content: newPost,
        time: "Just now",
        likes: 0,
        comments: 0,
        type: "post"
      };
      setUserPosts([newUserPost, ...userPosts]);
      setNewPost("");
    }
  };

  const filteredJobs = jobs.filter(job => {
    if (jobFilters.location && !job.location.toLowerCase().includes(jobFilters.location.toLowerCase())) return false;
    if (jobFilters.type && job.type !== jobFilters.type) return false;
    if (jobFilters.remote && !job.location.includes("Remote")) return false;
    return true;
  });

  const unreadNotifications = notifications.filter(n => !n.read).length;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px" }}>
        <div>
          <h2 style={{ fontSize: "1.8em", fontWeight: "bold", color: "#1e293b", marginBottom: "10px" }}>💼 Job Board & Social Feed</h2>
          <p style={{ color: "#64748b" }}>Find jobs, share opportunities, and connect with professionals</p>
        </div>
        <div style={{
          padding: "8px 16px",
          background: "#f1f5ff",
          borderRadius: "20px",
          color: "#667eea",
          fontWeight: "500",
          fontSize: "0.9em",
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          🔔 Notifications {unreadNotifications > 0 && <span style={{ background: "#ef4444", color: "white", padding: "2px 8px", borderRadius: "10px", fontSize: "0.8em" }}>{unreadNotifications}</span>}
        </div>
      </div>

      {/* Main Layout */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "30px", marginTop: "20px" }}>
        {/* Left Column - Create Post & Feed */}
        <div>
          {/* Create Post */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: "20px"
          }}>
            <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
              <div style={{
                width: "50px",
                height: "50px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
                fontSize: "1.2em",
                flexShrink: 0
              }}>
                Y
              </div>
              <textarea
                placeholder="Share job opportunity, ask for referrals, or post hiring needs..."
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                style={{
                  flex: 1,
                  padding: "15px",
                  border: "2px solid #e5e7eb",
                  borderRadius: "10px",
                  fontSize: "1em",
                  resize: "vertical",
                  minHeight: "100px"
                }}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button style={{ padding: "6px 12px", background: "#f1f5ff", color: "#667eea", border: "none", borderRadius: "15px", fontSize: "0.9em" }}>#hiring</button>
                <button style={{ padding: "6px 12px", background: "#f1f5ff", color: "#667eea", border: "none", borderRadius: "15px", fontSize: "0.9em" }}>#job</button>
                <button style={{ padding: "6px 12px", background: "#f1f5ff", color: "#667eea", border: "none", borderRadius: "15px", fontSize: "0.9em" }}>#referral</button>
                <button style={{ padding: "6px 12px", background: "#f1f5ff", color: "#667eea", border: "none", borderRadius: "15px", fontSize: "0.9em" }}>#opportunity</button>
              </div>
              <button onClick={handleCreatePost} style={{
                padding: "10px 25px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer"
              }}>
                📤 Post
              </button>
            </div>
          </div>

          {/* Social Feed */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "20px" }}>📝 Community Feed</h3>
            {userPosts.map(post => (
              <div key={post.id} style={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "15px"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "15px" }}>
                  <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <div style={{
                      width: "40px",
                      height: "40px",
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: "bold"
                    }}>
                      {post.user.charAt(0)}
                    </div>
                    <div>
                      <strong style={{ color: "#1e293b" }}>{post.user}</strong>
                      <div style={{ fontSize: "0.9em", color: "#64748b" }}>{post.role} • {post.company}</div>
                    </div>
                  </div>
                  <span style={{ color: "#94a3b8", fontSize: "0.9em" }}>{post.time}</span>
                </div>
                <p style={{ lineHeight: "1.6", marginBottom: "15px" }}>{post.content}</p>
                <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                  <button style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>👍 {post.likes}</button>
                  <button style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>💬 {post.comments}</button>
                  <button style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>↪️ Share</button>
                  {post.type === 'hiring' && <span style={{ marginLeft: "auto", background: "#fee2e2", color: "#dc2626", padding: "4px 10px", borderRadius: "15px", fontSize: "0.8em" }}>🔴 Hiring</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Job Listings & Notifications */}
        <div>
          {/* Job Filters */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: "20px"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "15px" }}>🔍 Filter Jobs</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <input
                type="text"
                placeholder="📍 Location"
                value={jobFilters.location}
                onChange={(e) => setJobFilters({...jobFilters, location: e.target.value})}
                style={{ padding: "10px 15px", border: "2px solid #e5e7eb", borderRadius: "8px", fontSize: "1em" }}
              />
              <select 
                value={jobFilters.type}
                onChange={(e) => setJobFilters({...jobFilters, type: e.target.value})}
                style={{ padding: "10px 15px", border: "2px solid #e5e7eb", borderRadius: "8px", fontSize: "1em" }}
              >
                <option value="">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
              <label style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={jobFilters.remote}
                  onChange={(e) => setJobFilters({...jobFilters, remote: e.target.checked})}
                  style={{ width: "18px", height: "18px" }}
                />
                🌐 Remote Only
              </label>
            </div>
          </div>

          {/* Job Listings */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
            marginBottom: "20px"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "20px" }}>🎯 Recommended Jobs ({filteredJobs.length})</h3>
            {filteredJobs.map(job => (
              <div key={job.id} style={{
                border: "1px solid #e5e7eb",
                borderRadius: "10px",
                padding: "20px",
                marginBottom: "15px",
                transition: "transform 0.3s"
              }}
              onMouseOver={(e) => e.target.style.transform = "translateY(-5px)"}
              onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                  <div>
                    <h4 style={{ fontWeight: "600", color: "#1e293b", marginBottom: "5px" }}>{job.title}</h4>
                    <p style={{ color: "#64748b", fontSize: "0.9em" }}>{job.company} • {job.location}</p>
                  </div>
                  {job.urgent && <span style={{ background: "#fee2e2", color: "#dc2626", padding: "4px 10px", borderRadius: "15px", fontSize: "0.8em", fontWeight: "bold" }}>🚨 URGENT</span>}
                </div>
                <p style={{ color: "#475569", margin: "10px 0" }}>{job.description}</p>
                <div style={{ display: "flex", gap: "15px", margin: "10px 0", color: "#64748b", fontSize: "0.9em" }}>
                  <span>💰 {job.salary}</span>
                  <span>⏰ {job.type}</span>
                  <span>👥 {job.applicants} applicants</span>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", margin: "10px 0" }}>
                  {job.skills.map((skill, idx) => (
                    <span key={idx} style={{ background: "#f1f5ff", color: "#667eea", padding: "4px 12px", borderRadius: "15px", fontSize: "0.85em" }}>{skill}</span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                  <button 
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: appliedJobs.includes(job.id) ? "#d1fae5" : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                      color: appliedJobs.includes(job.id) ? "#059669" : "white",
                      border: "none",
                      borderRadius: "8px",
                      fontWeight: "bold",
                      cursor: appliedJobs.includes(job.id) ? "not-allowed" : "pointer"
                    }}
                    onClick={() => handleApplyJob(job.id)}
                    disabled={appliedJobs.includes(job.id)}
                  >
                    {appliedJobs.includes(job.id) ? "✅ Applied" : "📝 Apply Now"}
                  </button>
                  <button style={{ padding: "10px 15px", background: "#f1f5ff", color: "#667eea", border: "none", borderRadius: "8px", cursor: "pointer" }}>💾 Save</button>
                  <button style={{ padding: "10px 15px", background: "#f1f5ff", color: "#667eea", border: "none", borderRadius: "8px", cursor: "pointer" }}>📤 Share</button>
                </div>
              </div>
            ))}
          </div>

          {/* Notifications */}
          <div style={{
            background: "white",
            borderRadius: "15px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
          }}>
            <h3 style={{ fontSize: "1.3em", fontWeight: "bold", color: "#1e293b", marginBottom: "20px" }}>🔔 Notifications</h3>
            {notifications.map(notif => (
              <div key={notif.id} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "12px",
                borderBottom: "1px solid #f1f5f9",
                background: !notif.read ? "#f0f9ff" : "transparent",
                borderRadius: "8px",
                marginBottom: "5px"
              }}>
                <div>
                  <p style={{ marginBottom: "5px" }}>{notif.message}</p>
                  <small style={{ color: "#94a3b8" }}>{notif.time}</small>
                </div>
                {!notif.read && <div style={{ width: "8px", height: "8px", background: "#3b82f6", borderRadius: "50%" }}></div>}
              </div>
            ))}
            <button style={{
              width: "100%",
              padding: "10px",
              background: "#f1f5ff",
              color: "#667eea",
              border: "none",
              borderRadius: "8px",
              marginTop: "15px",
              cursor: "pointer"
            }}>
              View All Notifications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App; 