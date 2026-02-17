import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Crops from "./pages/Crops";
import Community from "./pages/Community";
import "./styles/global.css";
import "./styles/Crops.css";
import "./styles/Home.css";// To prevent overriding Home styles


function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/crops" element={<Crops />} />
        <Route path="/community" element={<Community />} />
      </Routes>
    </div>
  );
}

export default App;
