import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Sidebar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="w-64 h-screen bg-white dark:bg-gray-900 text-black dark:text-white border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col justify-between">

      {/* Top Section */}
      <div>

        <h1 className="text-2xl font-bold mb-8">
          SkillForge
        </h1>

        <div className="flex flex-col gap-3">

          <Link
            to="/"
            className="px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          >
            Home
          </Link>

          <Link
            to="/courses"
            className="px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          >
            Courses
          </Link>

          {token && (
            <Link
              to="/dashboard"
              className="px-3 py-2 rounded hover:bg-gray-200 dark:hover:bg-gray-800 transition"
            >
              My Learning
            </Link>
          )}

        </div>

      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-3">

        {!token && (
          <>
            <Link
              to="/login"
              className="bg-blue-500 text-white text-center py-2 rounded hover:bg-blue-600"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-500 text-white text-center py-2 rounded hover:bg-green-600"
            >
              Register
            </Link>
          </>
        )}

        {token && (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white py-2 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}

        <ThemeToggle />

      </div>

    </div>
  );
}

export default Sidebar;