import React from "react";
import { FaTiktok, FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoCall } from "react-icons/io5";
import { IoIosMail } from "react-icons/io";
import Navbar from "../../Components/navbar";

import "./home.css";

export default function Home() {
  return (
    <div className="home">
      {/* Top Social + Contact Bar */}
      <div className="topbar flex justify-between items-center px-6 py-2 bg-gray-100 text-sm text-gray-700">
        
        {/* Social Icons */}
        <div className="flex space-x-4">
          <a href="#"><FaTiktok className="hover:text-blue-500" /></a>
          <a href="#"><FaFacebookF className="hover:text-blue-500" /></a>
          <a href="#"><FaXTwitter className="hover:text-blue-500" /></a>
          <a href="#"><FaInstagram className="hover:text-pink-500" /></a>
        </div>

        {/* Contact Info */}
        <div className="contact flex space-x-6 items-center">
          <div className="flex items-center space-x-2">
            <IoCall />
            <span>92-111-21-298</span>
          </div>
          <div className="flex items-center space-x-2">
            <IoIosMail />
            <span>info@baitussalam.org</span>
          </div>
        </div>
      </div>

   
    </div>
  );
}

