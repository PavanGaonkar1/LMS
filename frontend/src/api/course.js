import axios from "axios";

const API = "http://localhost:5000/api";

export const getCourses = async () => {
  const response = await axios.get(`${API}/courses`);
  return response.data;
};

export const enrollCourse = async (courseId, token) => {
  const response = await axios.post(
    `http://localhost:5000/api/courses/${courseId}/enroll`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};
export const getMyCourses = async (token) => {
  const response = await axios.get(
    "http://localhost:5000/api/courses/my-courses",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};
export const markLectureComplete = async (lectureId, token) => {
  const response = await axios.post(
    `http://localhost:5000/api/lectures/complete/${lectureId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export const getProgress = async (token) => {
  const response = await axios.get(
    "http://localhost:5000/api/progress",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};