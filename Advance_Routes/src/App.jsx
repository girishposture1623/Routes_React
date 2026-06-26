import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import About from "./Pages/About";
import Product from "./Pages/Product";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Courses from "./Pages/Courses";
import CoursesDetails from "./Pages/CoursesDetails";
import Navbar2 from "./components/Navbar2";
import Notfound from "./404page/Notfound";

const App = () => {
  return (
    <div className=" h-screen bg-black text-white">
      <Navbar />
      <Navbar2 />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="courses/:id" element={<CoursesDetails />} />
        <Route path="/product" element={<Product />}>
          <Route path="men" element={<Men />} />
          <Route path="women" element={<Women />} />
        </Route>
        <Route path="*" element={<Notfound />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
