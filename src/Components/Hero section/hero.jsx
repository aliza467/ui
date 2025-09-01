import React from "react";
import "./hero.css";

export default function Hero() {
  return (
    <div className="hero">
      <img src="/hero.png" alt="Banner" className="hero-image" />
      <div className="hero-text">
        <p className="health">Your Health Deserves Precision & Care</p>
        <p className="health2">Reliable & Afforable <br /> Diagnostic Testing</p>
        <p  className="health3">Experience accurate lab results, fast turnaround times, and professional care—all under one trusted name. Your health, our priority.</p>
      </div>
    </div>
  );
}