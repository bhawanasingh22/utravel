import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/home";
import CityDetail from "./pages/CityDetail";
import Itinerary from "./pages/Itinerary";
import Budget from "./pages/Budget";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/city/:id" element={<CityDetail />} />
        <Route path="/itinerary/:id" element={<Itinerary />} />
        <Route path="/budget" element={<Budget />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}