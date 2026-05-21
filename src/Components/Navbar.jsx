import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMenu,
  FiX,
  FiSearch,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";
import { useCart } from "../Context/CartContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLogin, setIsLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);

  const { cartItems } = useCart();
  const cartCount = cartItems.length;

  const navigate = useNavigate();

  // Sync login state with localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");
    let userData = null;

    try {
      const data = localStorage.getItem("user");
      if (data && data !== "undefined") {
        userData = JSON.parse(data);
      }
    } catch (err) {
      console.log("Navbar parse error:", err);
    }

    setIsLogin(!!token);
    setUser(userData);
    setRole(userRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");

    // Update state so navbar reacts instantly
    setIsLogin(false);
    setUser(null);
    setRole(null);

    navigate("/login");
  };

  return (
     <nav
     className="fixed top-0 left-0 w-full z-50 shadow-md border-b"
     style={{
      backdropFilter: "blur(12px)",
      background: "rgba(255,255,255,0.85)", // 👈 black ki jagah white glass effect
      borderColor: "rgba(0,0,0,0.05)",
     fontFamily: "'Georgia', 'Times New Roman', serif",
     }}
     >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
       <Link
       to="/"
       className="text-2xl font-bold tracking-tight"
       style={{ color: "#111110" }} // 👈 black text
       >
      Shop
      <span style={{ color: "#c8a97e" }}>Zone</span>
      </Link>

        {/* Desktop Links */}
        <ul
           className="hidden md:flex items-center gap-6 font-medium"
           style={{ color: "#5a5248" }}
            >
          {[
            { to: "/", label: "Home" },
            { to: "/products", label: "Products" },
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
          ].map(({ to, label }) => (
            <li key={to}>
              <Link
                to={to}
                className="transition-all duration-200"
                style={{ color: "#6b6258" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#c8a97e")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "#6b6258")
                }
              >
                {label}
              </Link>
            </li>
          ))}

          {role === "admin" && (
            <li>
              <Link
                to="/admin"
                className="transition-all duration-200"
                style={{ color: "#6b6258" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "#c8a97e")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "#6b6258")
                }
              >
                Admin Panel
              </Link>
            </li>
          )}
        </ul>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Search */}
             <div
         className="flex items-center px-4 py-2 rounded-full w-72 border"
         style={{
          background: "rgba(0,0,0,0.03)",
          borderColor: "rgba(0,0,0,0.08)",
             }}
       >
            <FiSearch
              className="mr-2"
              style={{ color: "#6b6258" }}
            />

            <input
               type="text"
                placeholder="Search..."
                 value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent outline-none w-full text-sm"
               style={{
               color: "#111110",
              }}
                />
          </div>

          {/* Cart */}
          <Link to="/cart" className="relative">
            <FiShoppingCart size={22} style={{ color: "#c8a97e" }} />

            {cartCount > 0 && (
              <span
                className="absolute -top-2 -right-2 text-white text-xs px-1.5 rounded-full"
                style={{
                  background: "#c8a97e",
                  color: "#111110",
                }}
              >
                {cartCount}
              </span>
            )}
          </Link>

          {/* User */}
          {isLogin ? (
            <>
              <div
                className="flex flex-col items-center text-sm"
                style={{ color: "#6b6258" }}
              >
                <FiUser size={22} style={{ color: "#c8a97e" }} />
                <span>{user?.name || "User"}</span>
              </div>

              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-full transition-all duration-200 font-semibold"
                style={{
                  background: "#c8a97e",
                  color: "#111110",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.opacity = "0.85")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.opacity = "1")
                }
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="transition-all duration-200"
                style={{
                  color: "#c8a97e",
                  fontWeight: "600",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.opacity = "0.8")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.opacity = "1")
                }
              >
                Login
              </Link>

              <Link
                to="/register"
                className="px-4 py-2 rounded-full transition-all duration-200 font-semibold"
                style={{
                  background: "#c8a97e",
                  color: "#111110",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.opacity = "0.85")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.opacity = "1")
                }
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          {menuOpen ? (
            <FiX
              size={26}
              onClick={() => setMenuOpen(false)}
              style={{ color: "#c8a97e" }}
            />
          ) : (
            <FiMenu
              size={26}
              onClick={() => setMenuOpen(true)}
              style={{ color: "#c8a97e" }}
            />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
          {menuOpen && (
          <div
            className="md:hidden px-6 py-5 space-y-4 border-t"
            style={{
             background: "#ffffff",
              borderColor: "rgba(0,0,0,0.05)",
             color: "#5a5248",
            }}
            >
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block"
          >
            Home
          </Link>

          <Link
            to="/products"
            onClick={() => setMenuOpen(false)}
            className="block"
          >
            Products
          </Link>

          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="block"
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="block"
          >
            Contact
          </Link>

          {role === "admin" && (
            <Link
              to="/admin"
              onClick={() => setMenuOpen(false)}
              className="block"
            >
              Admin Panel
            </Link>
          )}

          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="block"
          >
            Cart ({cartCount})
          </Link>

          {isLogin ? (
            <>
              <div
                className="flex flex-col items-center"
                style={{ color: "#6b6258" }}
              >
                <FiUser size={22} style={{ color: "#c8a97e" }} />
                <span>{user?.name || "User"}</span>
              </div>

              <button
                onClick={handleLogout}
                className="w-full py-2 rounded-full font-semibold"
                style={{
                  background: "#c8a97e",
                  color: "#111110",
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block"
                style={{
                  color: "#c8a97e",
                  fontWeight: "600",
                }}
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center py-2 rounded-full font-semibold"
                style={{
                  background: "#c8a97e",
                  color: "#111110",
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;