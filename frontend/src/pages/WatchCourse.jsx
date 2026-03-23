import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { markLectureComplete } from "../api/course";

function WatchCourse() {

  const { courseId } = useParams();

  const [lectures, setLectures] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState(null);
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    fetchLectures();
  }, []);

  const fetchLectures = async () => {
    try {
      const token = localStorage.getItem("token");

      // fetch lectures
      const res = await axios.get(
        `http://localhost:5000/api/lectures/course/${courseId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // fetch progress
      const progressRes = await axios.get(
        "http://localhost:5000/api/progress",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLectures(res.data);
      setSelectedLecture(res.data[0]);

      setCompleted(progressRes.data.map(p => p.lecture));

    } catch (error) {
      console.log(error);
    }
  };

  const handleComplete = async () => {
    try {
      const token = localStorage.getItem("token");

      await markLectureComplete(selectedLecture._id, token);

      alert("Lecture marked complete ✅");

      fetchLectures(); // refresh UI

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="flex gap-6">

      {/* Sidebar */}
      <div className="w-1/3 bg-gray-100 dark:bg-gray-800 p-4 rounded">

        <h2 className="text-xl font-bold mb-4">
          Lectures
        </h2>

        {lectures.map((lec) => {

          const isCompleted = completed.includes(lec._id);

          return (
            <div
              key={lec._id}
              onClick={() => setSelectedLecture(lec)}
              className={`p-2 cursor-pointer rounded flex justify-between items-center
                ${isCompleted
                  ? "bg-green-200 dark:bg-green-800"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700"}
              `}
            >
              <span>{lec.title}</span>

              {isCompleted && <span>✔</span>}
            </div>
          );
        })}

      </div>

      {/* Video */}
      <div className="w-2/3">

        {selectedLecture && (

          <div>

            <h2 className="text-2xl font-bold mb-4">
              {selectedLecture.title}
            </h2>

            <iframe
              width="100%"
              height="400"
              src={selectedLecture.videoUrl}
              title="video"
              allowFullScreen
              className="rounded"
            ></iframe>

            <p className="mt-4">
              {selectedLecture.description}
            </p>

            <button
              onClick={handleComplete}
              className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Mark as Completed
            </button>

          </div>

        )}

      </div>

    </div>

  );
}

export default WatchCourse;