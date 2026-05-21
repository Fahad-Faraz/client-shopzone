import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const Product = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getAllProducts");
        setProducts(res.data.data);
      } catch (err) {
        console.log(err);
        toast.error("Failed to fetch products");
      }
    };
    fetchProducts();
  }, []);

  const handleBuyNow = async (product) => {
    try {
      const res = await axios.post(
        "https://shopzone-ebon-xi.vercel.app/create-checkout-session",
        { productId: product._id }
      );
      window.location.href = res.data.url;
    } catch (err) {
      console.log(err);
      toast.error("Failed to initiate checkout");
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success("Added to cart!");
  };

  const filteredProducts = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || p.category === category;
    return matchSearch && matchCategory;
  });

  const categories = ["All", ...new Set(products.map((p) => p.category))];

  const isLoggedIn = () => !!localStorage.getItem("user");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f7f5f2",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        paddingBottom: "4rem"
      }}
    >
      {/* ================= HEADER ================= */}
      <div
        style={{
          background: "#1a1a1a",
          padding: "3rem 2rem 2.5rem",
          textAlign: "center"
        }}
      >
        <p style={{ fontSize: "0.72rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#a0998a", marginBottom: "0.5rem" }}>
          Curated Selection
        </p>
        <h1 style={{ color: "#fff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 800, margin: 0, letterSpacing: "-0.01em" }}>
          Our Products
        </h1>
        <p style={{ color: "#6b6258", marginTop: "0.6rem", fontSize: "0.95rem" }}>
          {filteredProducts.length} item{filteredProducts.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* ================= FILTERS ================= */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "1.5rem 1.5rem 0"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          {/* Category tabs */}
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                style={{
                  padding: "0.5rem 1.2rem",
                  borderRadius: "3rem",
                  border: "1.5px solid",
                  borderColor: category === cat ? "#1a1a1a" : "#ddd8d0",
                  background: category === cat ? "#1a1a1a" : "#fff",
                  color: category === cat ? "#fff" : "#5a5248",
                  fontFamily: "inherit",
                  fontSize: "0.82rem",
                  fontWeight: category === cat ? 700 : 400,
                  cursor: "pointer",
                  transition: "all 0.18s",
                  letterSpacing: "0.02em"
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              border: "1.5px solid #e5e0d8",
              padding: "0.6rem 1.2rem",
              borderRadius: "3rem",
              background: "#fff",
              fontSize: "0.88rem",
              outline: "none",
              fontFamily: "inherit",
              minWidth: "200px"
            }}
          />
        </div>
      </div>

      {/* ================= PRODUCTS GRID ================= */}
      <div
        style={{
          maxWidth: "1280px",
          margin: "2rem auto 0",
          padding: "0 1.5rem",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.5rem"
        }}
      >
        {filteredProducts.map((item) => (
          <div
            key={item._id}
            style={{
              background: "#fff",
              borderRadius: "1.5rem",
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
              transition: "box-shadow 0.25s, transform 0.25s",
              position: "relative"
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = "0 10px 36px rgba(0,0,0,0.13)";
              e.currentTarget.style.transform = "translateY(-4px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = "0 2px 10px rgba(0,0,0,0.06)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {/* Low stock badge */}
            {item.stock < 5 && (
              <div
                style={{
                  position: "absolute",
                  top: "0.75rem",
                  left: "0.75rem",
                  background: "#e63946",
                  color: "#fff",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  padding: "3px 10px",
                  borderRadius: "2rem",
                  letterSpacing: "0.05em",
                  zIndex: 2
                }}
              >
                LOW STOCK
              </div>
            )}

            {/* ✅ FIX: Image container — full display, no crop */}
            <div
              style={{
                width: "100%",
                height: "240px",
                background: "#f7f5f2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden"
              }}
            >
              <img
                src={item.image || "https://via.placeholder.com/400"}
                alt={item.title}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "14px",
                  transition: "transform 0.35s"
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
              />
            </div>

            {/* Card content */}
            <div style={{ padding: "1.1rem 1.3rem 1.4rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                <span
                  style={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: "#b5aa9a",
                    background: "#f7f5f2",
                    padding: "2px 9px",
                    borderRadius: "2rem"
                  }}
                >
                  {item.category}
                </span>
                <span style={{ fontSize: "0.78rem", color: item.stock < 5 ? "#e63946" : "#7dab6e", fontWeight: 600 }}>
                  {item.stock < 5 ? `${item.stock} left` : "In Stock"}
                </span>
              </div>

              <h3
                style={{
                  fontWeight: 700,
                  fontSize: "0.97rem",
                  color: "#1a1a1a",
                  margin: "0.4rem 0 0.3rem",
                  lineHeight: 1.35,
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 1,
                  WebkitBoxOrient: "vertical"
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  color: "#9a9186",
                  fontSize: "0.82rem",
                  lineHeight: 1.55,
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  marginBottom: "0.8rem"
                }}
              >
                {item.description}
              </p>

              {/* Price */}
              <span style={{ fontWeight: 800, fontSize: "1.2rem", color: "#1a1a1a" }}>
                ${item.price}
              </span>

              {/* Buttons */}
              <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.9rem" }}>
                <button
                  onClick={() => isLoggedIn() ? handleBuyNow(item) : navigate("/register")}
                  style={{
                    flex: 1,
                    background: "#1a1a1a",
                    color: "#fff",
                    border: "none",
                    padding: "0.65rem",
                    borderRadius: "0.8rem",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    transition: "background 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#333"}
                  onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
                >
                  Buy Now
                </button>

                <button
                  onClick={() => isLoggedIn() ? handleAddToCart(item) : navigate("/register")}
                  style={{
                    flex: 1,
                    background: "#f0ece5",
                    color: "#1a1a1a",
                    border: "none",
                    padding: "0.65rem",
                    borderRadius: "0.8rem",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: "0.85rem",
                    cursor: "pointer",
                    transition: "background 0.2s"
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#e5dfd5"}
                  onMouseLeave={e => e.currentTarget.style.background = "#f0ece5"}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && products.length > 0 && (
        <div style={{ textAlign: "center", marginTop: "5rem", color: "#b5aa9a" }}>
          <div style={{ fontSize: "3rem" }}>🔍</div>
          <p style={{ marginTop: "1rem", fontSize: "1rem" }}>No products found</p>
        </div>
      )}
    </div>
  );
};

export default Product;