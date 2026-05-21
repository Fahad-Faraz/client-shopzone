import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import axios from "axios";
import { toast } from "react-hot-toast";

const cityShippingFees = {
  Karachi: 5,
  Lahore: 7,
  Islamabad: 10,
  Other: 15,
};

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();

  const [orderInfo, setOrderInfo] = useState({
    name: "",
    email: "",
    phone: "",
    Adress: "",
    city: "",
    postalCode: "",
    homeNumber: "",
  });

  const handleChange = (e) => {
    setOrderInfo({ ...orderInfo, [e.target.name]: e.target.value });
  };

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shippingFee = cityShippingFees[orderInfo.city] || cityShippingFees["Other"];
  const totalPrice = subtotal + shippingFee;

  const handleBuyNow = async () => {
    if (!orderInfo.name || !orderInfo.email || !orderInfo.phone || !orderInfo.Adress || !orderInfo.city || !orderInfo.postalCode) {
      toast.error("Please fill in all required fields!");
      return;
    }
    if (cartItems.length === 0) {
      toast.error("Cart is empty!");
      return;
    }
    try {
      const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
      const shippingFee = cityShippingFees[orderInfo.city] || cityShippingFees["Other"];
      const totalPrice = subtotal + shippingFee;

      await axios.post("https://shopzone-ebon-xi.vercel.app/orders", {
        items: cartItems,
        orderInfo,
        shippingFee,
        totalPrice,
      });

      toast.success("Order saved successfully!");

      const res = await axios.post("https://shopzone-ebon-xi.vercel.app/create-checkout-session-cart", {
        cartItems: cartItems.map((item) => ({
          productId: item._id,
          quantity: item.quantity,
        })),
      });

      if (res.data.url) {
        window.location.href = res.data.url;
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong during checkout!");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "0.85rem 1rem",
    border: "1.5px solid #e5e0d8",
    borderRadius: "0.8rem",
    background: "#faf9f7",
    fontFamily: "'Georgia', serif",
    fontSize: "0.88rem",
    color: "#1a1a1a",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box",
  };

  // Empty state
  if (cartItems.length === 0)
    return (
      <div style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Georgia', serif",
        background: "#f7f5f2",
      }}>
        <div style={{ fontSize: "4rem", marginBottom: "1rem" }}>🛒</div>
        <h2 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#1a1a1a", margin: "0 0 0.5rem" }}>
          Your cart is empty
        </h2>
        <p style={{ color: "#9a9186", fontSize: "0.9rem" }}>
          Add some products to see them here!
        </p>
        <a href="/products" style={{
          marginTop: "1.5rem",
          background: "#1a1a1a",
          color: "#fff",
          textDecoration: "none",
          padding: "0.75rem 2rem",
          borderRadius: "3rem",
          fontFamily: "'Georgia', serif",
          fontWeight: 700,
          fontSize: "0.9rem",
        }}>
          Browse Products
        </a>
      </div>
    );

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f7f5f2",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "2.5rem 1.5rem 4rem",
    }}>
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        {/* Page Title */}
        <div style={{ marginBottom: "2rem" }}>
          <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#b5aa9a" }}>
            Review & Checkout
          </span>
          <h1 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#1a1a1a", margin: "0.3rem 0 0", letterSpacing: "-0.02em" }}>
            Your Cart
          </h1>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "1.5rem" }}>

          {/* ===== CART ITEMS ===== */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {cartItems.map((item) => (
              <div
                key={item._id}
                style={{
                  background: "#fff",
                  borderRadius: "1.2rem",
                  padding: "1.2rem 1.4rem",
                  border: "1px solid #edeae4",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  display: "flex",
                  alignItems: "center",
                  gap: "1.2rem",
                  flexWrap: "wrap",
                }}
              >
                {/* Image */}
                <div style={{
                  width: "80px", height: "80px",
                  background: "#f7f5f2",
                  borderRadius: "0.8rem",
                  overflow: "hidden",
                  flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: "100%", height: "100%", objectFit: "contain", padding: "6px" }}
                  />
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: "140px" }}>
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#1a1a1a", margin: "0 0 0.25rem" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.82rem", color: "#9a9186", margin: 0 }}>
                    ${item.price} each
                  </p>
                </div>

                {/* Quantity controls */}
                <div style={{ display: "flex", alignItems: "center", gap: "0", border: "1.5px solid #edeae4", borderRadius: "0.7rem", overflow: "hidden" }}>
                  <button
                    onClick={() => updateQuantity(item._id, -1)}
                    style={{
                      padding: "0.4rem 0.85rem",
                      background: "#f7f5f2",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "1rem",
                      color: "#4a4540",
                      fontFamily: "inherit",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "#edeae4"}
                    onMouseLeave={e => e.currentTarget.style.background = "#f7f5f2"}
                  >
                    −
                  </button>
                  <span style={{ padding: "0.4rem 1rem", fontSize: "0.9rem", fontWeight: 700, color: "#1a1a1a" }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item._id, 1)}
                    style={{
                      padding: "0.4rem 0.85rem",
                      background: "#f7f5f2",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "1rem",
                      color: "#4a4540",
                      fontFamily: "inherit",
                      transition: "background 0.15s",
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "#edeae4"}
                    onMouseLeave={e => e.currentTarget.style.background = "#f7f5f2"}
                  >
                    +
                  </button>
                </div>

                {/* Item total */}
                <span style={{ fontWeight: 800, fontSize: "1rem", color: "#1a1a1a", minWidth: "60px", textAlign: "right" }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </span>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item._id)}
                  style={{
                    background: "none",
                    border: "1.5px solid #edeae4",
                    borderRadius: "0.6rem",
                    padding: "0.4rem 0.75rem",
                    color: "#c0a090",
                    fontFamily: "inherit",
                    fontSize: "0.78rem",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#fee"; e.currentTarget.style.borderColor = "#f5c0b0"; e.currentTarget.style.color = "#c0392b"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.borderColor = "#edeae4"; e.currentTarget.style.color = "#c0a090"; }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* ===== ORDER SUMMARY ===== */}
          <div style={{
            background: "#fff",
            borderRadius: "1.2rem",
            padding: "1.5rem",
            border: "1px solid #edeae4",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}>
            <h3 style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#b5aa9a", margin: "0 0 1rem" }}>
              Order Summary
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                ["Subtotal", `$${subtotal.toFixed(2)}`],
                ["Shipping", `$${shippingFee.toFixed(2)}`],
              ].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.88rem", color: "#7a7268" }}>
                  <span>{label}</span>
                  <span>{val}</span>
                </div>
              ))}
              <div style={{ borderTop: "1px solid #edeae4", paddingTop: "0.8rem", marginTop: "0.3rem", display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.05rem", color: "#1a1a1a" }}>
                <span>Total</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* ===== SHIPPING FORM ===== */}
          <div style={{
            background: "#fff",
            borderRadius: "1.2rem",
            padding: "1.8rem",
            border: "1px solid #edeae4",
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
          }}>
            <span style={{ fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#b5aa9a" }}>
              Delivery Details
            </span>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 800, color: "#1a1a1a", margin: "0.3rem 0 1.5rem", letterSpacing: "-0.01em" }}>
              Shipping & Contact Info
            </h2>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.85rem" }}>
              <input type="text" name="name" placeholder="Full Name" value={orderInfo.name} onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />

              <input type="email" name="email" placeholder="Email Address" value={orderInfo.email} onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />

              <input type="text" name="phone" placeholder="Phone Number" value={orderInfo.phone} onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />

              <input type="text" name="Adress" placeholder="Street Address" value={orderInfo.Adress} onChange={handleChange}
                style={{ ...inputStyle, gridColumn: "1 / -1" }}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />

              <input type="text" name="homeNumber" placeholder="Apt / Home No. (optional)" value={orderInfo.homeNumber} onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />

              <input type="text" name="city" placeholder="City" value={orderInfo.city} onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />

              <input type="text" name="postalCode" placeholder="Postal Code" value={orderInfo.postalCode} onChange={handleChange}
                style={inputStyle}
                onFocus={e => e.target.style.borderColor = "#1a1a1a"}
                onBlur={e => e.target.style.borderColor = "#e5e0d8"} />
            </div>

            {/* City shipping hint */}
            {orderInfo.city && (
              <div style={{
                marginTop: "0.8rem",
                padding: "0.7rem 1rem",
                background: "#f7f5f2",
                borderRadius: "0.7rem",
                fontSize: "0.82rem",
                color: "#7a7268",
              }}>
                📦 Shipping to <strong>{orderInfo.city}</strong>: ${shippingFee.toFixed(2)}
              </div>
            )}

            <button
              onClick={handleBuyNow}
              style={{
                marginTop: "1.4rem",
                width: "100%",
                background: "#1a1a1a",
                color: "#fff",
                border: "none",
                padding: "1rem",
                borderRadius: "0.9rem",
                fontFamily: "inherit",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: "0.03em",
                transition: "background 0.2s, transform 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "#333"; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "#1a1a1a"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              Place Order & Pay →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;