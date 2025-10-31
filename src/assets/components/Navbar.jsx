import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const username = useSelector((state) => state.enrolled.user);

  return (
    <nav className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-xl sticky top-0 z-50 transition-all">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-white cursor-pointer hover:scale-110 transition-transform">
          E-Learning
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center font-medium text-white">
          <Link to="/" className="hover:text-yellow-300 transition-colors">Home</Link>
          <Link to="/courses" className="hover:text-yellow-300 transition-colors">Courses</Link>
          <Link to="/sigin" className="hover:text-yellow-300 transition-colors">Sign In</Link>
          <Link to="/mycourse" className="hover:text-yellow-300 transition-colors">MyCourses</Link>

          {/* Display logged-in username */}
          {username && <span className="font-semibold">👋 {username.name}</span>}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col space-y-3 p-4 bg-gradient-to-b from-purple-500 via-pink-500 to-red-500 rounded-b-xl shadow-lg">
          <Link to="/" className="text-white hover:text-yellow-300 transition-colors" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/courses" className="text-white hover:text-yellow-300 transition-colors" onClick={() => setOpen(false)}>Courses</Link>
          <Link to="/sigin" className="text-white hover:text-yellow-300 transition-colors" onClick={() => setOpen(false)}>Sign In</Link>
          <Link to="/mycourse" className="text-white hover:text-yellow-300 transition-colors" onClick={() => setOpen(false)}>MyCourses</Link>

          {/* Optional: show username in mobile menu */}
          {username && <span className="text-white font-semibold mt-2">👋 {username.name}</span>}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
