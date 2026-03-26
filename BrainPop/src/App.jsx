import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Section1 from "./components/Section1/Section1";
import ExploreSection from "./components/Section2/ExploreSection";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        
        {/* Navbar (Top) */}
        <Navbar />

        {/* Page Content */}
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Section1 />} />
            <Route path="/explore" element={<ExploreSection />} />
          </Routes>
        </div>

        {/* Footer (Bottom) */}
        <Footer />

      </div>
    </Router>
  );
};

export default App;