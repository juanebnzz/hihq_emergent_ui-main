import React from "react";
import "./App.css";
import "./styles/dark.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { ThemeProvider } from "./theme/ThemeContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Process from "./pages/Process";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import ListBusiness from "./pages/ListBusiness";
import Contact from "./pages/Contact";
import HomeDark from "./pages/HomeDark";
import AboutDark from "./pages/AboutDark";
import ProcessDark from "./pages/ProcessDark";
import ServicesDark from "./pages/ServicesDark";
import ServiceDetailDark from "./pages/ServiceDetailDark";
import ListBusinessDark from "./pages/ListBusinessDark";
import ContactDark from "./pages/ContactDark";
import DesignComparison from "./pages/DesignComparison";

function App() {
  return (
    <div className="App">
      <ThemeProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/process" element={<Process />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/list-business" element={<ListBusiness />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dark" element={<HomeDark />} />
            <Route path="/dark/about" element={<AboutDark />} />
            <Route path="/dark/process" element={<ProcessDark />} />
            <Route path="/dark/services" element={<ServicesDark />} />
            <Route path="/dark/services/:slug" element={<ServiceDetailDark />} />
            <Route path="/dark/list-business" element={<ListBusinessDark />} />
            <Route path="/dark/contact" element={<ContactDark />} />
            <Route path="/compare" element={<DesignComparison />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </div>
  );
}

export default App;
