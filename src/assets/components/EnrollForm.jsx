import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCourse } from "./utils/enrollSlice";

const EnrollForm = ({ onSubmit, courseTitle }) => {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [experience, setExperience] = useState("Beginner");
  const [agree, setAgree] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agree) {
      alert("You must agree to the terms and conditions");
      return;
    }

    const enrollmentData = {
      name,
      email,
      phone,
      experience,
      course: courseTitle,
      date: new Date().toISOString(),
    };

    // ✅ Add course to Redux
    dispatch(addCourse(enrollmentData));

    // ✅ Optional: for other side effects
    if (onSubmit) onSubmit(enrollmentData);

    // ✅ Reset form
    setName("");
    setEmail("");
    setPhone("");
    setExperience("Beginner");
    setAgree(false);
  };

  return (
    <form
      className="mt-6 space-y-5 p-6 rounded-2xl shadow-2xl bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 border border-purple-200"
      onSubmit={handleSubmit}
    >
      <h2 className="text-2xl font-extrabold text-center bg-clip-text text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-blue-600 mb-4">
        Enroll in {courseTitle|| "this course"} 🚀
      </h2>

      <div>
        <label className="block mb-1 text-gray-700 font-medium">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          required
        />
      </div>

      <div>
        <label className="block mb-1 text-gray-700 font-medium">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          required
        />
      </div>

      <div>
        <label className="block mb-1 text-gray-700 font-medium">Phone</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        />
      </div>

      <div>
        <label className="block mb-1 text-gray-700 font-medium">Experience Level</label>
        <select
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="w-full border-2 border-purple-300 px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          checked={agree}
          onChange={(e) => setAgree(e.target.checked)}
          className="mr-2 accent-purple-500"
        />
        <label className="text-gray-700 font-medium">
          I agree to the <span className="text-purple-600 underline">terms and conditions</span>
        </label>
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-full text-white font-bold bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-lg hover:scale-105 transition-transform"
      >
        Enroll Now 🎓
      </button>
    </form>
  );
};

export default EnrollForm;

