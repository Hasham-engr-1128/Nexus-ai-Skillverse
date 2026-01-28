import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>SkillVerse AI</h2>
      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/jobs">Jobs</Link>
        <Link to="/resume">Resume AI</Link>
        <Link to="/interview">Interview AI</Link>
      </div>
    </nav>
  );
}
