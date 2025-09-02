import React from "react";
import Nav from "../../Components/nav/nav"
import Navbar from "../../Components/Navbar/navbar";
import Hero from "../../Components/Hero section/hero";
import { FaHandsHoldingChild } from "react-icons/fa6";
import { HiClipboardDocumentList } from "react-icons/hi2";
import { SlBadge } from "react-icons/sl";import { TiTick } from "react-icons/ti";
import Card from "../../Components/Card/card";


import "./home.css";

export default function Home() {
  return (
   <div>
    <Nav/>
    <Navbar/>
    <Hero/>

   <div className="info-section">
  <div className="info-column">
    <div className="icon-wrapper">
      <a style={{ color: "pink", fontSize:"30px" }} href=""><FaHandsHoldingChild/></a>
      <span className="vertical-line"></span>
    </div>
    <div className="column-text">
      <h3>Affordable Pricing</h3>
      <p>Affordable, high-quality diagnostics with packages for every budget..</p>
    </div>
  </div>

  <div className="info-column">
    <div className="icon-wrapper">
      <a style={{ color: "blue", fontSize:"30px" }} className="column-icon"><HiClipboardDocumentList/></a>
      <span className="vertical-line"></span>
    </div>
    <div className="column-text">
      <h3>24-Hour Reportin</h3>
      <p>Fast results—most routine tests delivered within 24 hours.</p>
    </div>
  </div>

  <div className="info-column">
    <div className="icon-wrapper">
      <a  style={{ color: "green", fontSize:"30px" }}><SlBadge/></a>
      <span className="vertical-line"></span>
    </div>
    <div className="column-text">
      <h3>ISO / NABL Accredited</h3>
      <p>We follow global standards to ensure accurate, reliable results.</p>
    </div>
  </div>

  
</div>
 <div>
  <div  className="home-content-wrapper">
    <div className="two-column-section">
  <div className="left-column">
    <div className="image-wrapper">
      <img src="../../../public/child.png" alt="Main" className="main-image" />
      <img src="../../../public/multi0.jpg" alt="Overlay" className="overlay-image" />
      <img src="../../../public/multi2.png" alt="Overlay" className="overlay-image2" />
      <img src="../../../public/multi3.png" alt="Overlay" className="overlay-image3" />
    </div>
  </div>
  <div className="right-column">
    <p style={{backgroundColor: "#F15A22", width:"150px", padding:"7px", borderRadius:"5px"}}>Why choose us</p>
    <h2>Your Partner in Trusted Diagnostics</h2>
    <p>
     At Baitussalam, we believe healthcare begins with accurate information...
    </p>
    <div style={{ display: "flex", alignItems: "center"}}>
      <a  style={{ color: "blue", fontSize:"30px" }} href=""><TiTick /></a>
      <p>Easy online booking and report access via patient portal</p>
    </div>
    <div style={{ display: "flex", alignItems: "center"}}>
      <a  style={{ color: "blue", fontSize:"30px" }} href=""><TiTick /></a>
      <p>Easy online booking and report access via patient portal</p>
    </div>
  </div>
</div>




 </div>
 <div className="horizontal-text-section">
  <div style={{marginLeft:"50px"}} className="text-column">
    <p style={{backgroundColor: "#F15A22", width:"220px", padding:"2px", borderRadius:"5px", textAlign:"center"}}>Book Your Lab Test Today</p>
    <p style={{fontSize:"30px", fontWeight:"300"}}>Baitussalam Laboratory <br /> Diagnostic Center</p>
    <button className="contribute-btn">Check Test Report</button>
    <button style={{backgroundColor:"white", color:"black", border:"2px solid black"}} className="contribute-btn">See OPD Schedules</button>
   
  </div>

  <div className="text-column">
    
    <p>
      Welcome to the Baitussalam Laboratory and Diagnostic Center in Karachi, Pakistan. Our mission at Baitussalam Welfare Trust is to provide compassionate care to those in need, especially those with limited incomes. <br /> <br /> We understand the importance of accurate diagnosis and safe treatment for diseases, which is why we have established this state-of-the-art laboratory and diagnostic center.
    </p>
  </div>

  </div>

  <div style={{backgroundColor:"#D9D9D9", padding:"90px", position:"relative", 
  
  borderBottomLeftRadius:"50% 20%",
  borderBottomRightRadius:"50% 20%"}}>
    <div >
    <div style={{textAlign:"center", marginTop:"50px", margin:" 0 auto"}} >
      <p style={{margin:"auto",backgroundColor: "#F15A22", width:"220px", padding:"6px", borderRadius:"5px", textAlign:"center"}}>Our Diagnostic Services</p>
      <h2 style={{marginTop:"10px"}}>Accurate & Diverse Diagnostics</h2>
      <p style={{textAlign:"center",marginTop:"10px"}}>We offer a comprehensive menu of diagnostic tests to support your health at every stage. From routine blood work to <br />
         advanced imaging and wellness panels, our services are designed for precision, convenience, and early detection.</p>

    </div>
  </div>

  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", marginTop: "70px", marginBottom:"50px"}}>
      <Card
        image="../../../public/card1.png"
        title="Blood Tests"
        description="Check your overall health with complete blood counts (CBC), ESR, lipid profiles, and more."
        button={"Learn More"}
        
        
      />
      <Card
        image="../../../public/card2.png"
        title="Diabetes Pane"
        description="Track your sugar levels, HbA1c, insulin sensitivity, and early signs of diabetes"
        button={"Learn More"}
      />
      <Card
        image="../../../public/card3.png"
        title="Urine & Stool Tests"
        description="Detect infections, digestive issues, or nutrient absorption problems with simple."
        button={"Learn More"}
      />
      <br />
      <Card
        image="/../../../public/card4.png"
        title="MRI & CT Scan"
        description="Advanced imaging services for detailed insight into internal organs, tissues, and bones"
        button={"Learn More"}
      />
      <Card
        image="../../../public/card5.png"
        title="Heart Profile"
        description="Monitor your cardiovascular health with ECGs, cholesterol panels...Monitor your cardiovascular health with ECGs, cholesterol panels..."
        button={"Learn More"}
      />
      <Card
        image="../../../public/bloodImg.png"
        title="Vitamin D & B12 Testing"
        description="Identify common deficiencies affecting energy, immunity, and bone health."
        button={"Learn More"}
      />

    </div>
    <button style={{textAlign:"center"}}>Explore</button>
  </div>
</div>




   </div>
  
    

   
    
  );
}

