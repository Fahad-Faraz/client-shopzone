import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Products from "./Pages/Products";
import Admin from "./Pages/Admin";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import About from "./Pages/About";
import Cart from "./Pages/Cart";
import ProtectedRoute from "./Components/ProtectedRoute";
import AdminProtectedRoute from "./Components/AdminProtectedRoute";
import Unauthorized from "./Components/UnAutharized";
import useAutoLogout from "./hooks/useAutoLogout";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { CartProvider } from "./Context/CartContext";

const Layout = () => {
  const location = useLocation();
  useAutoLogout();
  const hideNavbarRoutes = ["/login", "/register"];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      <div className={!shouldHideNavbar ? "pt-20" : ""}>
        <Routes>
          {/* PUBLIC */}
          <Route path="/login" element={<Unauthorized><Login /></Unauthorized>} />
          <Route path="/register" element={<Unauthorized><Register /></Unauthorized>} />

          {/* USER */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />
          <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* ADMIN */}
          <Route path="/admin" element={<AdminProtectedRoute><Admin /></AdminProtectedRoute>} />

          {/* FALLBACK */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      {!shouldHideNavbar && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <Layout />
        <Toaster />       
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;