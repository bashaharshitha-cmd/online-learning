import React from 'react';
import { Routes, Route } from "react-router-dom";
import Navbar from './assets/components/Navbar';
import Home from './assets/components/Home';
import Sigin from './assets/components/Sigin';
import Courses from './assets/components/Courses';
import  Coursesdetails from './assets/components/Coursesdetails'
import QuizzList from './assets/components/QuizzList';
import MyCourses from './assets/components/MyCourses';

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sigin" element={<Sigin />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<Coursesdetails />} />
          <Route path="/course/:id/quizzes" element={<QuizzList />} />
           <Route path="/mycourse" element={<MyCourses />} />
      </Routes>
    </div>
  );
}

export default App;

