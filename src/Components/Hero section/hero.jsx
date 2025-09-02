import React from "react";
import "./hero.css";

export default function Hero() {
  return (
    <div className="hero">
      <img src="/hero.jpg" alt="Banner" className="hero-image" />
      <div className="hero-text">
        <p className="health">Your Health Deserves Precision & Care</p>
        <p className="health2">Reliable & Afforable <br /> Diagnostic Testing</p>
        <p  className="health3">Experience accurate lab results, fast turnaround times, and professional care- </p>
        <p  className="health3"> all under one trusted name. Your health, our priority.</p>
        <button className="contribute-btn">Explore Test Packages</button>
        
        <button className="contribute-btn">Donate</button>

      </div>


      
    </div>
  );
}