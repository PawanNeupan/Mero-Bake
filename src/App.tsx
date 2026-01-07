import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import pages
import Home from "./pages/home";
import Products from "./pages/Products";
import Experiences from "./pages/Experiences";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import logo from "../src/assets/images/logo.png"

function App() {
  return (
    <div className="min-h-screen w-full bg-[#FFFBF5] text-amber-900">
      <Router>
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full bg-[#FFF7ED] text-amber-900 shadow-md z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            
            {/* Left: Logo */}
            <div className="text-xl font-bold hover:text-amber-600 transition-colors duration-300">
              <Link to="/" className="flex items-center gap-3">
  <img
    src={logo}
    alt="Mero Bake Logo"
    className="h-15 w-auto object-contain"
  />
</Link>
            </div>

            {/* Middle: Navigation Links */}
            <ul className="flex gap-8 font-medium">
              <li><Link to="/" className="hover:text-amber-600 transition-colors duration-300">Home</Link></li>
              <li><Link to="/products" className="hover:text-amber-600 transition-colors duration-300">Products</Link></li>
              <li><Link to="/experiences" className="hover:text-amber-600 transition-colors duration-300">Experiences</Link></li>
              <li><Link to="/about" className="hover:text-amber-600 transition-colors duration-300">About</Link></li>
              <li><Link to="/contact" className="hover:text-amber-600 transition-colors duration-300">Contact</Link></li>
            </ul>

            {/* Right: Login & Cart */}
            <div className="flex gap-6 font-medium">
              {/* <Link to="/login" className="hover:text-amber-600 transition-colors duration-300">Login</Link>
              <Link to="/cart" className="hover:text-amber-600 transition-colors duration-300">🛒 Cart</Link> */}
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <div className="pt-24 min-h-screen">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
