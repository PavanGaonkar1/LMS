import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="flex flex-col items-center justify-center text-center mt-20">

      {/* Hero Section */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6">
        Learn Skills That Matter 🚀
      </h1>

      <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mb-8">
        SkillForge is your personal learning platform where you can explore
        courses, track your progress, and master new skills at your own pace.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">

        <button
          onClick={() => navigate("/courses")}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
        >
          Browse Courses
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
        >
          My Learning
        </button>

      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl">

        <div className="p-6 rounded-xl bg-gray-100 dark:bg-gray-800">
          <h2 className="text-xl font-semibold mb-2">
            📚 Learn Anytime
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Access courses anytime and learn at your own pace.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-gray-100 dark:bg-gray-800">
          <h2 className="text-xl font-semibold mb-2">
            🎥 Video Lectures
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Watch high-quality lectures and improve your skills.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-gray-100 dark:bg-gray-800">
          <h2 className="text-xl font-semibold mb-2">
            📊 Track Progress
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor your learning journey with progress tracking.
          </p>
        </div>

      </div>

    </div>

  );
}

export default Home;