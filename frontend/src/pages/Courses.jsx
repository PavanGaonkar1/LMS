import { useEffect, useState } from "react";
import { getCourses } from "../api/course";
import { useNavigate } from "react-router-dom";

function Courses() {

  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      console.log("COURSES:", data);
      setCourses(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div>

      <h1 className="text-3xl font-bold mb-6">
        Courses
      </h1>

      {courses.length === 0 ? (
        <p>No courses available</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {courses.map((course) => (

            <div
              key={course._id}
              onClick={() => navigate(`/course/${course._id}`)}
              className="rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 shadow hover:shadow-lg hover:scale-105 transition cursor-pointer"
            >

              {/* Thumbnail */}
              <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-500"></div>

              {/* Content */}
              <div className="p-4">

                <h2 className="text-lg font-semibold">
                  {course.title}
                </h2>

                <p className="text-sm mt-2 text-gray-600 dark:text-gray-400 line-clamp-3">
                  {course.description}
                </p>

                <div className="flex justify-between items-center mt-4">

                  <span className="text-blue-500 font-bold">
                    ₹{course.price}
                  </span>

                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {course.instructor?.name}
                  </span>

                </div>

              </div>

            </div>

          ))}

        </div>
      )}

    </div>

  );
}

export default Courses;