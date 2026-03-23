import { useEffect, useState } from "react";
import { getMyCourses, getProgress } from "../api/course";
import { useNavigate } from "react-router-dom";

function Dashboard() {

  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyCourses();
  }, []);

  const fetchMyCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const coursesData = await getMyCourses(token);
      const progressData = await getProgress(token);

      setCourses(coursesData);
      setProgress(progressData);

    } catch (error) {
      console.log(error);
    }
  };

  // 🔥 Calculations
  const completedLectures = progress.length;
  const totalLectures = courses.length * 3; // temporary logic

  const percentage =
    totalLectures === 0
      ? 0
      : Math.round((completedLectures / totalLectures) * 100);

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className="p-6 rounded-xl bg-blue-500 text-white shadow">
          <h2>Courses Enrolled</h2>
          <p className="text-2xl font-bold mt-2">
            {courses.length}
          </p>
        </div>

        <div className="p-6 rounded-xl bg-green-500 text-white shadow">
          <h2>Completed Lectures</h2>
          <p className="text-2xl font-bold mt-2">
            {completedLectures}
          </p>
        </div>

        <div className="p-6 rounded-xl bg-purple-500 text-white shadow">
          <h2>Progress</h2>

          <p className="text-2xl font-bold mt-2">
            {percentage}%
          </p>

          {/* 🔥 Progress Bar */}
          <div className="w-full bg-gray-300 rounded-full h-2 mt-3">
            <div
              className="bg-white h-2 rounded-full transition-all"
              style={{ width: `${percentage}%` }}
            ></div>
          </div>

        </div>

      </div>

      {/* Courses */}
      <h2 className="text-2xl font-semibold mb-4">
        My Courses
      </h2>

      {courses.length === 0 ? (
        <p>You have not enrolled in any courses</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {courses.map((course) => (

            <div
              key={course._id}
              onClick={() => navigate(`/watch/${course._id}`)}
              className="rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow hover:scale-105 transition cursor-pointer"
            >

              <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-500"></div>

              <div className="p-4">
                <h2 className="text-lg font-semibold">
                  {course.title}
                </h2>

                <p className="text-sm mt-2 text-gray-600 dark:text-gray-400">
                  {course.description}
                </p>
              </div>

            </div>

          ))}

        </div>
      )}

    </div>

  );
}

export default Dashboard;