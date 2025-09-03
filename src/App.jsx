import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MiniNavbar from "./components/MiniNavbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Merch from "./pages/Merch";
import Contact from "./pages/Contact";
import Membership from "./pages/Membership";
import MainNavbar from "./components/MainNavbar";
import Faq from "./pages/Faq";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Support from "./pages/Support";
import NotFound from "./pages/NotFound";


function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
    
  <MiniNavbar />

        <MainNavbar/>

        <div className="h-[100px] md:h-[120px]" />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/merch" element={<Merch />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/membership" element={<Membership />} />

    {/* Placeholder pages */}
        <Route path="/faq" element={<Faq />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/support" element={<Support />} />

        {/* Catch all unknown routes */}
        <Route path="*" element={<NotFound />} />

          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
