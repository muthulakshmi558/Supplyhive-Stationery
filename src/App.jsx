import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import CartPage from "./pages/Cart";
import CheckoutPage from "./pages/Checkout";
import MyorderPage from "./pages/MyordersPage";
import TrackOrderPage from "./pages/TrackOrderPage";
import Contact from "./pages/Contact";
import LoginPage from "./pages/LoginPage";
import { CartProvider } from "./context/CartContext"; 

// 🔹 Component to handle title change
function TitleManager() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Home | My Shop",
      "/about": "About Us | My Shop",
      "/contact": "Contact Us | My Shop",
      "/shop": "Shop | My Shop",
      "/cart": "Your Cart | My Shop",
      "/checkout": "Checkout | My Shop",
      "/my-orders": "My Orders | My Shop",
      "/login": "Login / Register | My Shop",
    };

    // Special dynamic route
    if (location.pathname.startsWith("/track-order")) {
      document.title = "Track Your Order | My Shop";
    } else {
      document.title = titles[location.pathname] || "My Shop";
    }
  }, [location]);

  return null; // no UI, only effect
}

function App() {
  return (
    <CartProvider>
      <Router>
        <TitleManager /> {/* 👈 Attach Title Manager */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/my-orders" element={<MyorderPage />} />
          <Route path="/track-order/:id" element={<TrackOrderPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
