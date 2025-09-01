
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import './style.css'
import Home from "./Pages/Home/home.jsx";
export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/"></Link>
        
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        
      </Routes>
    </Router>
  );
}


