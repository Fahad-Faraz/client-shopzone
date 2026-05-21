import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [category, setCategory] = useState("all");
  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);

  const [page, setPage] = useState(1);
  const itemsPerPage = 6;
  const [cartOpen, setCartOpen] = useState(false);

  const navigate = useNavigate();
  const { addToCart, cartItems = [] } = useCart();

  // ================= FETCH PRODUCTS =================
  useEffect(() => {
    const getProducts = async () => {
      const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getAllProducts");
      setProducts(res.data.data || res.data.products || []);
    };
    getProducts();
  }, []);

  // ================= FETCH BANNERS =================
  useEffect(() => {
    const getBanners = async () => {
      const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getBanner");
      setBanners(res.data.data || res.data.banners || []);
    };
    getBanners();
  }, []);

  // ================= AUTO SLIDE =================
  useEffect(() => {
    if (!banners.length) return;
    const interval = setInterval(() => {
      setCurrentSlide((p) => (p + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners]);

  // ================= CATEGORIES =================
  const categories = useMemo(() => {
    const cats = products.map((p) => p.category);
    return ["all", ...new Set(cats)];
  }, [products]);

  // ================= FILTER PRODUCTS =================
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const title = p.title || "";
      const matchSearch = title.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === "all" || p.category === category;
      return matchSearch && matchCategory;
    });
  }, [products, search, category]);

  // ================= PAGINATION =================
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, page]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // ================= WISHLIST =================
  const toggleWishlist = (id) => {
    setWishlist((p) =>
      p.includes(id) ? p.filter((i) => i !== id) : [...p, id]
    );
  };

  // ================= BUY =================
  const handleBuyNow = async (product) => {
    try {
      const res = await axios.post(
        "https://shopzone-ebon-xi.vercel.app/create-checkout-session",
        { productId: product._id }
      );
      window.location.href = res.data.url;
    } catch (err) {
      console.log(err);
    }
  };

  const isLoggedIn = () => !!localStorage.getItem("user");

  // ================= SKELETON =================
  const SkeletonCard = () => (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm animate-pulse">
      <div className="bg-gray-100 h-64 w-full" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-gray-200 rounded-full w-3/4" />
        <div className="h-3 bg-gray-100 rounded-full w-full" />
        <div className="h-3 bg-gray-100 rounded-full w-5/6" />
        <div className="flex gap-3 pt-2">
          <div className="h-10 bg-gray-200 rounded-2xl flex-1" />
          <div className="h-10 bg-gray-100 rounded-2xl flex-1" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: "#f7f5f2", fontFamily: "'Georgia', 'Times New Roman', serif" }}>

      {/* ================= BANNER ================= */}
      <div className="relative h-[320px] md:h-[540px] overflow-hidden" style={{ borderRadius: "0 0 2.5rem 2.5rem" }}>
        {banners.map((b, i) => (
          <div
            key={b._id}
            className="absolute inset-0 transition-all duration-1000"
            style={{ opacity: i === currentSlide ? 1 : 0 }}
          >
            <img src={b.image} className="w-full h-full object-cover" alt={b.title} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.18) 100%)" }} />
            <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 text-white max-w-2xl">
              <span style={{ fontSize: "0.78rem", letterSpacing: "0.22em", textTransform: "uppercase", opacity: 0.75, fontFamily: "'Georgia', serif" }}>
                New Collection
              </span>
              <h1 className="mt-2 font-bold leading-tight" style={{ fontSize: "clamp(1.8rem, 5vw, 3.5rem)", letterSpacing: "-0.01em" }}>
                {b.title || "Best Shopping Experience"}
              </h1>
              <p className="mt-3" style={{ opacity: 0.82, fontSize: "1rem", maxWidth: "420px", lineHeight: 1.6 }}>
                {b.description || "Premium products at best prices"}
              </p>
              <button
                className="mt-6 w-fit px-8 py-3 font-semibold transition-all duration-200"
                style={{
                  background: "#fff",
                  color: "#1a1a1a",
                  borderRadius: "3rem",
                  fontSize: "0.9rem",
                  letterSpacing: "0.04em",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.18)"
                }}
              >
                Shop Now
              </button>
            </div>
          </div>
        ))}

        {/* Slide dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              style={{
                width: i === currentSlide ? "2rem" : "0.5rem",
                height: "0.5rem",
                borderRadius: "1rem",
                background: "#fff",
                opacity: i === currentSlide ? 1 : 0.45,
                transition: "all 0.35s",
                border: "none",
                cursor: "pointer"
              }}
            />
          ))}
        </div>
      </div>

      {/* ================= DEALS ================= */}
      <div className="max-w-7xl mx-auto px-5 mt-8">
        <div
          className="flex items-center gap-3 px-6 py-4 rounded-2xl"
          style={{ background: "linear-gradient(90deg, #e63946 0%, #ff6b6b 100%)", color: "#fff" }}
        >
          <span style={{ fontSize: "1.3rem" }}>🔥</span>
          <div>
            <span className="font-bold" style={{ fontSize: "1rem", letterSpacing: "0.02em" }}>Flash Deals</span>
            <span className="ml-2" style={{ opacity: 0.88, fontSize: "0.9rem" }}>— Limited Time Offers</span>
          </div>
        </div>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="max-w-7xl mx-auto px-5 mt-5 flex flex-col md:flex-row gap-3">
        <input
          style={{
            flex: 1,
            border: "1.5px solid #e5e0d8",
            padding: "0.8rem 1.2rem",
            borderRadius: "1rem",
            background: "#fff",
            fontSize: "0.95rem",
            outline: "none",
            fontFamily: "inherit"
          }}
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />

        <select
          style={{
            border: "1.5px solid #e5e0d8",
            padding: "0.8rem 1.2rem",
            borderRadius: "1rem",
            background: "#fff",
            fontSize: "0.95rem",
            outline: "none",
            fontFamily: "inherit",
            cursor: "pointer",
            minWidth: "140px"
          }}
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
        >
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>

        <button
          onClick={() => setCartOpen(true)}
          style={{
            background: "#1a1a1a",
            color: "#fff",
            padding: "0.8rem 1.5rem",
            borderRadius: "1rem",
            fontFamily: "inherit",
            fontSize: "0.95rem",
            border: "none",
            cursor: "pointer",
            whiteSpace: "nowrap"
          }}
        >
          🛒 Cart ({cartItems.length})
        </button>
      </div>

      {/* ================= SECTION TITLE ================= */}
      <div className="max-w-7xl mx-auto px-5 mt-10 mb-6 flex items-end justify-between">
        <div>
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#a0998a" }}>
            Our Collection
          </p>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 700, color: "#1a1a1a", marginTop: "0.2rem" }}>
            Featured Products
          </h2>
        </div>
        <p style={{ color: "#a0998a", fontSize: "0.88rem" }}>
          {filteredProducts.length} items
        </p>
      </div>

      {/* ================= PRODUCTS ================= */}
      <div className="max-w-7xl mx-auto px-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProducts.length === 0
          ? Array(6).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : paginatedProducts.map((item) => (
              <div
                key={item._id}
                style={{
                  background: "#fff",
                  borderRadius: "1.5rem",
                  overflow: "hidden",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                  transition: "box-shadow 0.25s, transform 0.25s",
                  cursor: "pointer"
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.13)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                {/* ✅ FIX: Image container with fixed height, image fills without cropping */}
                <div style={{ width: "100%", height: "260px", background: "#f7f5f2", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ maxWidth: "100%", maxHeight: "100%", width: "100%", height: "100%", objectFit: "contain", padding: "12px" }}
                  />
                </div>

                <div style={{ padding: "1.2rem 1.4rem 1.4rem" }}>
                  {/* Wishlist + Category row */}
                  <div className="flex justify-between items-center mb-1">
                    <span style={{ fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "#b5aa9a", background: "#f7f5f2", padding: "2px 10px", borderRadius: "2rem" }}>
                      {item.category}
                    </span>
                    <button
                      onClick={() => toggleWishlist(item._id)}
                      style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.15rem", lineHeight: 1 }}
                    >
                      {wishlist.includes(item._id) ? "❤️" : "🤍"}
                    </button>
                  </div>

                  <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#1a1a1a", marginTop: "0.5rem", lineHeight: 1.35 }}>
                    {item.title}
                  </h3>

                  <p style={{ color: "#9a9186", fontSize: "0.83rem", marginTop: "0.35rem", lineHeight: 1.55, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    {item.description || "No description"}
                  </p>

                  {/* Price + Stock */}
                  <div className="flex justify-between items-center mt-3">
                    <span style={{ fontWeight: 800, fontSize: "1.15rem", color: "#1a1a1a" }}>
                      ${item.price}
                    </span>
                    <span style={{ fontSize: "0.78rem", color: item.stock < 5 ? "#e63946" : "#7dab6e" }}>
                      {item.stock < 5 ? `⚠ Only ${item.stock} left` : `✓ In Stock`}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 mt-4">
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
                        fontWeight: 600,
                        fontSize: "0.88rem",
                        cursor: "pointer",
                        transition: "background 0.2s"
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = "#333"}
                      onMouseLeave={e => e.currentTarget.style.background = "#1a1a1a"}
                    >
                      Buy Now
                    </button>

                    <button
                      onClick={() => isLoggedIn() ? addToCart(item) : navigate("/register")}
                      style={{
                        flex: 1,
                        background: "#f0ece5",
                        color: "#1a1a1a",
                        border: "none",
                        padding: "0.65rem",
                        borderRadius: "0.8rem",
                        fontFamily: "inherit",
                        fontWeight: 600,
                        fontSize: "0.88rem",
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

      {/* ================= PAGINATION ================= */}
      <div className="flex justify-center gap-2 mt-10 pb-14">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            style={{
              width: "2.3rem",
              height: "2.3rem",
              borderRadius: "50%",
              border: "none",
              background: page === i + 1 ? "#1a1a1a" : "#e8e4dc",
              color: page === i + 1 ? "#fff" : "#5a5248",
              fontWeight: 600,
              fontSize: "0.9rem",
              cursor: "pointer",
              transition: "all 0.2s",
              fontFamily: "inherit"
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* ================= FLOATING CART ================= */}
      {cartOpen && (
        <>
          <div
            onClick={() => setCartOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", zIndex: 49 }}
          />
          <div
            style={{
              position: "fixed",
              right: 0,
              top: 0,
              width: "340px",
              height: "100%",
              background: "#fff",
              zIndex: 50,
              overflowY: "auto",
              padding: "2rem 1.5rem",
              boxShadow: "-8px 0 40px rgba(0,0,0,0.12)",
              fontFamily: "inherit"
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 style={{ fontWeight: 700, fontSize: "1.2rem", color: "#1a1a1a" }}>
                Your Cart ({cartItems.length})
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                style={{ background: "#f0ece5", border: "none", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer", fontSize: "1rem" }}
              >
                ✕
              </button>
            </div>

            {cartItems.length === 0 && (
              <div style={{ textAlign: "center", color: "#b5aa9a", marginTop: "3rem" }}>
                <div style={{ fontSize: "3rem" }}>🛒</div>
                <p style={{ marginTop: "1rem" }}>Your cart is empty</p>
              </div>
            )}

            {cartItems.map((c, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.9rem 0",
                  borderBottom: "1px solid #f0ece5",
                  gap: "1rem"
                }}
              >
                <span style={{ fontSize: "0.9rem", color: "#1a1a1a", flex: 1, lineHeight: 1.4 }}>{c.title}</span>
                <span style={{ fontWeight: 700, color: "#1a1a1a", whiteSpace: "nowrap" }}>${c.price}</span>
              </div>
            ))}

            {cartItems.length > 0 && (
              <div style={{ marginTop: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1rem", paddingTop: "0.5rem" }}>
                  <span>Total</span>
                  <span>${cartItems.reduce((sum, c) => sum + c.price, 0).toFixed(2)}</span>
                </div>
                <button
                  style={{
                    width: "100%",
                    marginTop: "1.2rem",
                    background: "#1a1a1a",
                    color: "#fff",
                    border: "none",
                    padding: "0.9rem",
                    borderRadius: "0.9rem",
                    fontFamily: "inherit",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    cursor: "pointer"
                  }}
                >
                  Checkout
                </button>
              </div>
            )}
          </div>
        </>
      )}

    </div>
  );
};

export default Home;