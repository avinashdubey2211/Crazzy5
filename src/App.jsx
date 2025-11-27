import React, { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import Homes from "./Page/Homes/Index";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./Shared/Navber/Navbar";
import Login from "./Pages/Login/Login";
import Card_Detail from "./Component/ Card_Detail/ Card_Detail";
// import Navbar from "./Shared/Navbar/Navbar";

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return null;
}

function App() {
  return (
    <div className=" w-full ">
      {/* <ScrollToTop /> */}

      <Navbar />
      <div className="w-full h-full">
        <Routes>
          <Route path="/" element={<Homes />} />
          <Route path="/login" element={<Login />} />
          <Route path="/card_detail" element={<Card_Detail />} />
        </Routes>
      </div>

      {/* WhatsApp  Button */}
      <a
        href="https://wa.me/917317018945"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 z-50 left-10 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition duration-300"
      >
        <FaWhatsapp size={30} />
      </a>
    </div>
  );
}

export default App;
