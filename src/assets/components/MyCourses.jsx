import React from "react";
import { useSelector } from "react-redux";

const MyCourses = () => {
  const courses = useSelector((state) => state.enrolled.courses);

  if (!courses || courses.length === 0) {
    return (
      <p className="text-center text-lg text-gray-600 mt-10">
        You haven’t enrolled in any courses yet.
      </p>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-12 p-6 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-3xl shadow-lg">
      <h2 className="text-4xl font-extrabold text-center mb-10 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600">
        My Enrolled Courses 🎓
      </h2>

      <div className="space-y-6">
        {courses.map((course, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-2xl shadow-md border-l-4 border-purple-400 hover:shadow-lg transition-transform transform hover:-translate-y-1"
          >
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              {course.course || "Course"}
            </h3>
            <p className="text-gray-700">
              <strong>Name:</strong> {course.name}
            </p>
            <p className="text-gray-700">
              <strong>Email:</strong> {course.email}
            </p>
            <p className="text-gray-700">
              <strong>Experience:</strong> {course.experience}
            </p>
            <p className="text-gray-500">
              <strong>Date:</strong>{" "}
              {new Date(course.date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      <p className="text-center text-sm text-gray-600 mt-6">
        Total Enrolled Courses:{" "}
        <span className="font-bold text-purple-600">{courses.length}</span>
      </p>
    </div>
  );
};

export default MyCourses;
