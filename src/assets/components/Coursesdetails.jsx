import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import EnrollForm from "./EnrollForm"; // ✅ import your separate form
import QuizzList from "./QuizzList";
import Courses from "./Courses";

const courseData = [
  {
    id: 1,
    title: "React for Beginners",
    author: "John Doe",
    description: "Learn the fundamentals of React — from components and props to hooks — through hands-on projects.",
    details: `
      🚀 This course is designed for beginners to build dynamic web apps using React.
      Learn reusable components, state management, and handling user interactions.
      Complete hands-on projects for practical experience.
      Understand best practices and clean code principles.
      Build responsive, interactive applications.
      Start your journey to become a confident React developer! 🌟
    `,
    videos: [
      "https://www.youtube.com/embed/w7ejDZ8SWv8",
      "https://www.youtube.com/embed/Ke90Tje7VS0"
    ],
  },
  {
    id: 2,
    title: "Advanced React",
    author: "Sarah Miller",
    description: "Master advanced React concepts like context, reducers, performance tuning, and optimization.",
    details: `
      ⚡ Take your React skills to the next level.
      Learn advanced hooks, state management, and reusable component patterns.
      Optimize app performance and scalability.
      Explore real-world projects and code challenges.
      Apply best practices used by professional developers.
      Build high-performance React applications! 🌟
    `,
    videos: [
      "https://www.youtube.com/embed/8aGhZQkoFbQ",
      "https://www.youtube.com/embed/dpw9EHDh2bM"
    ],
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    author: "Emily Clark",
    description: "Master the core concepts of JavaScript and write efficient, modern code.",
    details: `
      🌟 Learn variables, functions, loops, and objects.
      Understand ES6+ features like arrow functions, spread/rest operators.
      Handle events and DOM manipulation efficiently.
      Build interactive web applications with confidence.
      Apply best practices and debug effectively.
      Become a strong foundation JavaScript developer.
    `,
    videos: [
      "https://www.youtube.com/embed/PkZNo7MFNFg",
      "https://www.youtube.com/embed/hdI2bqOjy3c"
    ],
  },
  {
    id: 4,
    title: "CSS & Tailwind Mastery",
    author: "Michael Brown",
    description: "Learn modern CSS techniques and Tailwind CSS for responsive web design.",
    details: `
      🎨 Understand layout, flexbox, and grid systems.
      Style beautiful components using Tailwind CSS utilities.
      Build fully responsive, mobile-friendly web pages.
      Learn animations, transitions, and hover effects.
      Apply design best practices for professional-looking sites.
      Gain hands-on experience with modern CSS frameworks.
    `,
    videos: [
      "https://www.youtube.com/embed/d1g7XIoMe18",
      "https://www.youtube.com/embed/TmZBBXELj_k"
    ],
  },
  {
    id: 5,
    title: "Node.js & Express",
    author: "Sophia Lee",
    description: "Build fast and scalable backend applications using Node.js and Express.",
    details: `
      ⚡ Learn server-side JavaScript with Node.js.
      Handle requests and routes using Express framework.
      Connect to databases and manage CRUD operations.
      Build RESTful APIs for real-world applications.
      Understand middleware, authentication, and security.
      Deploy backend applications with confidence.
    `,
    videos: [
      "https://www.youtube.com/embed/fBNz5xF-Kx4",
      "https://www.youtube.com/embed/L72fhGm1tfE"
    ],
  },
  {
    id: 6,
    title: "Fullstack React & Node",
    author: "David Wilson",
    description: "Combine React frontend with Node.js backend to build complete web applications.",
    details: `
      🚀 Learn to integrate React and Node.js seamlessly.
      Handle frontend state management and backend APIs.
      Build fullstack projects with authentication and database integration.
      Understand deployment workflows for production apps.
      Apply best practices for scalable fullstack architecture.
      Gain experience building real-world fullstack applications.
    `,
    videos: [
      "https://www.youtube.com/embed/4UZrsTqkcW4",
      "https://www.youtube.com/embed/SxRZ3r_kdUo"
    ],
  },
  {
    id: 7,
    title: "Python for Web Development",
    author: "Olivia Martinez",
    description: "Learn Python fundamentals and build web applications with Django or Flask.",
    details: `
      🐍 Understand Python basics and advanced concepts.
      Create dynamic web applications using Django or Flask.
      Work with databases and perform CRUD operations.
      Handle templates, forms, and user authentication.
      Apply best practices for clean and maintainable code.
      Build deployable Python web projects confidently.
    `,
    videos: [
      "https://www.youtube.com/embed/_uQrJ0TkZlc",
      "https://www.youtube.com/embed/rfscVS0vtbw"
    ],
  },
  {
    id: 8,
    title: "TypeScript Essentials",
    author: "Liam Johnson",
    description: "Master TypeScript and write safe, scalable JavaScript applications.",
    details: `
      ⚡ Learn TypeScript types, interfaces, and classes.
      Understand static typing for better code quality.
      Integrate TypeScript with React and Node.js projects.
      Catch errors during development for safer apps.
      Apply advanced TypeScript patterns for professional development.
      Build scalable and maintainable applications confidently.
    `,
    videos: [
      "https://www.youtube.com/embed/BwuLxPH8IDs",
      "https://www.youtube.com/embed/N6pXz_zZyV0"
    ],
  },
  {
    id: 9,
    title: "Next.js & React",
    author: "Ava Thompson",
    description: "Learn Next.js to build fast, SEO-friendly React applications.",
    details: `
      🚀 Understand server-side rendering and static generation.
      Build dynamic web apps with routing and API integration.
      Optimize performance and SEO for React applications.
      Deploy Next.js apps on platforms like Vercel.
      Apply best practices for scalable production applications.
      Create modern, production-ready React projects efficiently.
    `,
    videos: [
      "https://www.youtube.com/embed/mTz0GXj8NN0",
      "https://www.youtube.com/embed/IkOVe40Sy0U"
    ],
  },
  {
    id: 10,
    title: "React Native Mobile Apps",
    author: "Ethan White",
    description: "Build cross-platform mobile apps using React Native and Expo.",
    details: `
      📱 Learn React Native components and navigation.
      Build iOS and Android apps from a single codebase.
      Work with APIs, state management, and local storage.
      Apply styling and layout for mobile screens.
      Test and debug mobile applications efficiently.
      Deploy mobile apps to app stores successfully.
    `,
    videos: [
      "https://www.youtube.com/embed/0-S5a0eXPoc",
      "https://www.youtube.com/embed/Hf4MJH0jDb4"
    ],
  },
];


const Courcesdetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courseData.find((c) => c.id === parseInt(id));

  const [enrolled, setEnrolled] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [showQuizzes, setShowQuizzes] = useState(false);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-50">
        <h2 className="text-3xl font-semibold text-red-600 mb-4">
          🚫 Course not found!
        </h2>
        <button
          onClick={() => navigate("/cources")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  const handleEnrollSubmit = (data) => {
    console.log("Enrollment Data:", data);
    setEnrolled(true);
    setShowForm(false);
  };

  return (
    <section className="p-8 bg-gradient-to-b from-blue-50 to-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
        {/* Course Header */}
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-3">
          {course.title}
        </h1>
        <p className="text-center text-gray-600 mb-4">
          👨‍🏫 <span className="font-medium">{course.author}</span>
        </p>
        <p className="text-gray-700 text-center mb-6">{course.description}</p>

        <div className="bg-blue-50 p-5 rounded-lg text-gray-700 mb-6 whitespace-pre-line leading-relaxed border-l-4 border-blue-500">
          {course.details}
        </div>

        {/* Enroll Section */}
        {!enrolled && !showForm && (
          <div className="text-center">
            <button
              onClick={() => setShowForm(true)}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg shadow-md text-lg hover:bg-blue-700 transition-all"
            >
              Enroll Now 🚀
            </button>
          </div>
        )}

        {showForm && !enrolled && <EnrollForm  courseTitle={course.title} onSubmit={handleEnrollSubmit} />}

        {/* After Enrollment */}
        {enrolled && (
          <div className="mt-10">
            <p className="text-green-600 text-xl font-semibold mb-6 text-center">
              🎉 Registration Successful! Here are your learning materials:
            </p>

            {/* Videos */}
            <div className="space-y-6">
              {course.videos.map((video, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-xl shadow-md border border-gray-200"
                >
                  <iframe
                    className="w-full h-64 sm:h-80"
                    src={video}
                    title={`Course Video ${index + 1}`}
                    allowFullScreen
                  ></iframe>
                </div>
              ))}
            </div>

            {/* Quizzes */}
            <div className="mt-10 text-center">
              <button
                onClick={() => setShowQuizzes((prev) => !prev)}
                className="px-8 py-3 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 transition-all text-lg"
              >
                {showQuizzes ? "Hide Quizzes ❌" : "Take Quiz 🧠"}
              </button>
            </div>

            {showQuizzes && (
              <div className="mt-8 bg-purple-50 rounded-xl p-6 border border-purple-100 shadow-inner">
                <QuizzList courseId={course.id} />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Courcesdetail;