import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import CourseDetails from "./pages/CourseDetails";
import WatchCourse from "./pages/WatchCourse";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
<BrowserRouter>

  <div className="flex">

    {/* Sidebar */}
    <Sidebar />

    {/* Main Content */}
    <div className="flex-1 min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white p-6">

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/watch/:courseId" element={<WatchCourse />} />

      </Routes>

    </div>

  </div>

</BrowserRouter>
  );
}

export default App;