import { useState } from "react";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import "./App.css";
import {Routes,Route} from "react-router-dom";
import About from "./pages/About";
import Landing from "./pages/Landing";

import Footer from "./Components/Footer";
import ContactSection from "./Components/ContactSection";
import ProductCards from "./Components/ProductCards";
function App(){
  const[view,setView]=useState("desktop");
  return(
    <>
    <div className="device-bar">
      <button onClick={()=>setView("desktop")}>laptop</button>
      <button onClick={()=>setView("tablet")}>tablet</button>
      <button onClick={()=>setView("mobile")}>mobile</button>
    </div>
    <div className={`page-container ${view}`}>
      
    <Navbar/>
    
    
  <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/landing" element={<Landing />} />
</Routes>
    
    <ProductCards/>
    <ContactSection/>
    <Footer/>
    
    </div>
    
    
    </>
  );
}
export default App;