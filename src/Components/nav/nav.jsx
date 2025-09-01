import React from "react";
import { FaTiktok, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import Navbar from "../../Components/Navbar/navbar";

import "./nav.css";

export default function Home() {
  return (
    <div className="home">
      {/* Top Social + Contact Bar */}
      <div className="topbar">
        {/* Social Icons */}
        <div className="social-icons">
          <a href="#"><FaTiktok /></a>
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaXTwitter /></a>
          <a href="#"><FaInstagram /></a>
        </div>

        {/* Contact Info */}
        <div className="contact">
          <div className="contact-item">
            <IoCall />
            <span>92-111-21-298</span>
          </div>
          <div className="contact-item">
            <IoIosMail />
            <span>info@baitussalam.org</span>
          </div>
        </div>
      </div>

     
    </div>
  );
}
