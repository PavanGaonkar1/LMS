import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b border-gray-300 dark:border-gray-700">

      <h1 className="text-xl font-bold">SkillForge</h1>

      <div className="flex gap-6 items-center">

        <Link to="/">Home</Link>
        <Link to="/courses">Courses</Link>

        {token && <Link to="/dashboard">Dashboard</Link>}

        {!token && <Link to="/login">Login</Link>}
        {!token && <Link to="/register">Register</Link>}

        {token && (
          <button
            onClick={handleLogout}
            className="bg-red-500 px-3 py-1 rounded text-white"
          >
            Logout
          </button>
        )}

        <ThemeToggle />

      </div>

    </nav>
  );
}

export default Navbar;