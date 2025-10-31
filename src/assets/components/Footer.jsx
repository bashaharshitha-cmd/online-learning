import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsBrowserChrome } from "react-icons/bs";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white py-12 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-4">LearnOnline</h3>
          <p className="text-gray-200">
            Empowering learners worldwide with interactive courses, expert instructors, and career-focused learning paths.
          </p>
        </div>

        {/* Courses */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Courses</h3>
          <ul className="space-y-2 text-gray-200">
            <li><Link to="/courses" className="hover:text-yellow-300">React</Link></li>
            <li><Link to="/courses" className="hover:text-yellow-300">HTMl</Link></li>
            <li><Link to="/courses" className="hover:text-yellow-300">JvaScript</Link></li>
            <li><Link to="/courses" className="hover:text-yellow-300">CSS</Link></li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Features</h3>
          <ul className="space-y-2 text-gray-200">
            <li>Interactive Lessons</li>
            <li>Expert Instructors</li>
            <li>Certificates of Completion</li>
            <li>Flexible Learning Schedule</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
          <p className="text-gray-200 mb-4">Email: support@learnonline.com</p>
          <div className="flex space-x-4 text-2xl">
            <a href="#" className="hover:text-yellow-300"><BsBrowserChrome /></a>
            <a href="#" className="hover:text-yellow-300"><FaInstagram /></a>
            <a href="#" className="hover:text-yellow-300"><FaFacebook /></a>
            <a href="#" className="hover:text-yellow-300"><FaXTwitter /></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-200 text-sm">
        &copy; {new Date().getFullYear()} LearnOnline. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
