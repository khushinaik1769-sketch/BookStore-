import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import Home from "./home/Home";
import Course from "./course/Course";
import About from "./about/About";
import Contact from "./contact/Contact";
import Profile from "./components/Profile";
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/course" element={<Course />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

export default App;