import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Challenges from "./pages/Challenges";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
import Prototype from "./pages/Prototype";
import Footer from "./components/Footer";
import ScrollToTop from "./pages/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>

    <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/team" element={<Team />} />
        <Route path="/prototype" element={<Prototype />} />
        <Route path="/contact" element={<Contact />} />
        
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}