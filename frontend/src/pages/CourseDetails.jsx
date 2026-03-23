import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { enrollCourse } from "../api/course";

function CourseDetails() {

  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    fetchCourse();
  }, []);

  const fetchCourse = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/courses/${id}`);
      setCourse(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEnroll = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first");
        return;
      }

      await enrollCourse(id, token);

      alert("Enrolled successfully 🎉");

    } catch (error) {
      console.log(error.response?.data);
      alert(error.response?.data?.message || "Enrollment failed");
    }
  };

  if (!course) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6">

      <h1 className="text-3xl font-bold mb-4">
        {course.title}
      </h1>

      <p className="mb-4 text-gray-700 dark:text-gray-300">
        {course.description}
      </p>

      <p className="text-xl text-blue-500 mb-2">
        ₹{course.price}
      </p>

      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Instructor: {course.instructor?.name}
      </p>

      <button
        onClick={handleEnroll}
        className="bg-green-500 text-white px-5 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Enroll Now
      </button>

    </div>
  );
}

export default CourseDetails;   