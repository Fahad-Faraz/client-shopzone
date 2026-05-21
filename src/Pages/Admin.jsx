import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const Admin = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [loading, setLoading] = useState(false);

  // PRODUCT
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  // BANNER
  const [bannerUrl, setBannerUrl] = useState("");
  const [banners, setBanners] = useState([]);
  const [editBannerId, setEditBannerId] = useState(null);

  // USERS & ORDERS
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);

  // ✅ Helper: safely get admin info from localStorage
  const getAdminInfo = () => {
    try {
      const raw = localStorage.getItem("user");
      if (raw && raw !== "undefined") {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.log("getAdminInfo parse error:", e);
    }
    return null;
  };

  // ================= API =================

  const getProducts = async () => {
    try {
      const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getAllProducts");
      setProducts(res.data.data || []);
    } catch (err) {
      console.log("GET PRODUCTS ERROR:", err);
      toast.error("Failed to fetch products");
    }
  };

  const getBanners = async () => {
    try {
      const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getBanner");
      setBanners(res.data.data || []);
    } catch (err) {
      console.log("GET BANNERS ERROR:", err);
      toast.error("Failed to fetch banners");
    }
  };

  const getOrders = async () => {
    try {
      const res = await axios.get("https://shopzone-ebon-xi.vercel.app/orders");
      setOrders(res.data || []);
    } catch (err) {
      console.log("GET ORDERS ERROR:", err);
    }
  };

  const getUsers = async () => {
    try {
      const role = localStorage.getItem("role");
      if (role !== "admin") return;

      const user = getAdminInfo();
      if (!user || !user.email) return;

      const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getAllUsers", {
        params: { email: user.email, role }
      });

      setUsers(res.data.data || []);
    } catch (err) {
      console.log("GET USERS ERROR:", err);
    }
  };

  useEffect(() => {
    getProducts();
    getBanners();
    getOrders();
    getUsers();
  }, []);

  // ================= PRODUCT =================

  const handleProduct = async () => {
    if (!title || !price) return toast.error("Title & price required");

    setLoading(true);

    const payload = {
      title,
      description: desc,
      price: Number(price),
      stock: Number(stock),
      category,
      image,
    };

    try {
      if (editId) {
        await axios.put(`https://shopzone-ebon-xi.vercel.app/updateProduct/${editId}`, payload);
        toast.success("Product updated!");
      } else {
        await axios.post("https://shopzone-ebon-xi.vercel.app/createProducts", payload);
        toast.success("Product added!");
      }

      clearForm();
      getProducts();
    } catch (err) {
      console.log("PRODUCT ERROR:", err);
      toast.error(err?.response?.data?.message || "Failed to save product");
    }

    setLoading(false);
  };

  const editProduct = (p) => {
    setEditId(p._id);
    setTitle(p.title);
    setDesc(p.description);
    setPrice(p.price);
    setStock(p.stock);
    setCategory(p.category);
    setImage(p.image);
    window.scrollTo(0, 0);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete product?")) return;
    try {
      await axios.delete(`https://shopzone-ebon-xi.vercel.app//deleteProduct/${id}`);
      toast.success("Deleted!");
      getProducts();
    } catch (err) {
      toast.error("Failed to delete");
    }
  };

  const clearForm = () => {
    setTitle(""); setDesc(""); setPrice(""); setStock(""); setCategory(""); setImage(""); setEditId(null);
  };

  // ================= BANNER =================

  const handleBanner = async () => {
    if (!bannerUrl) return toast.error("Enter banner URL");

    setLoading(true);

    try {
      if (editBannerId) {
        await axios.put(`https://shopzone-ebon-xi.vercel.app/updateBanner/${editBannerId}`, { image: bannerUrl });
        toast.success("Banner updated!");
      } else {
        await axios.post("https://shopzone-ebon-xi.vercel.app/createBanner", { image: bannerUrl });
        toast.success("Banner added!");
      }

      setBannerUrl("");
      setEditBannerId(null);
      getBanners();

    } catch (err) {
      console.log("BANNER ERROR:", err);
      toast.error(err?.response?.data?.message || "Failed to save banner");
    }

    setLoading(false);
  };

  const editBanner = (b) => {
    setEditBannerId(b._id);
    setBannerUrl(b.image);
  };

  const deleteBanner = async (id) => {
    if (!window.confirm("Delete banner?")) return;
    try {
      await axios.delete(`https://shopzone-ebon-xi.vercel.app/deleteBanner/${id}`);
      toast.success("Banner deleted!");
      getBanners();
    } catch (err) {
      toast.error("Failed to delete banner");
    }
  };

  // ================= USERS =================

  const toggleUser = async (id) => {
    try {
      const user = getAdminInfo();
      const role = localStorage.getItem("role");

      if (!user) return toast.error("Not logged in");

      await axios.put(
        `https://shopzone-ebon-xi.vercel.app/toggleUser/${id}`,
        {},
        {
          params: { email: user.email, role },
          headers: { userid: user._id || "" },
        }
      );

      toast.success("User status updated!");
      getUsers();
    } catch (error) {
      console.log("TOGGLE ERROR:", error);
      toast.error("Failed to toggle user");
    }
  };

  const deleteUser = async (id) => {
    try {
      if (!window.confirm("Delete user?")) return;

      const user = getAdminInfo();
      const role = localStorage.getItem("role");

      if (!user) return toast.error("Not logged in");

      await axios.delete(`https://shopzone-ebon-xi.vercel.app/deleteUser/${id}`, {
        params: { email: user.email, role },
      });

      toast.success("User deleted!");
      getUsers();
    } catch (error) {
      console.log("DELETE USER ERROR:", error);
      toast.error("Failed to delete user");
    }
  };

  // ================= ORDERS =================

  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`https://shopzone-ebon-xi.vercel.app/updateOrderStatus/${id}`, { status });
      toast.success("Status updated!");
      getOrders();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const chartData = [
    { name: "Products", value: products.length },
    { name: "Users", value: users.length },
    { name: "Orders", value: orders.length },
  ];

  const totalStock = products.reduce((a, b) => a + (parseInt(b.stock) || 0), 0);

  // ================= UI =================

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-100 to-slate-200">

      {/* MOBILE TOPBAR */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white shadow-md p-4 flex justify-between items-center z-50">
        <h1 className="font-bold text-indigo-600">Admin Panel</h1>
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>☰</button>
      </div>

      {/* SIDEBAR */}
      <div className={`fixed lg:static top-0 left-0 h-full w-72 bg-white shadow-xl p-6 z-40 transform transition-transform duration-300
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>

        <h2 className="text-2xl font-bold mb-10 text-indigo-600">Admin</h2>

        {["dashboard", "products", "banners", "orders", "users"].map(sec => (
          <button key={sec}
            onClick={() => { setActiveSection(sec); setSidebarOpen(false); }}
            className={`block w-full text-left px-4 py-3 rounded-xl mb-2 transition
            ${activeSection === sec ? "bg-indigo-600 text-white" : "hover:bg-indigo-50"}`}
          >
            {sec.toUpperCase()}
          </button>
        ))}
      </div>

      {/* OVERLAY */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* MAIN */}
      <div className="flex-1 p-4 lg:p-8 mt-16 lg:mt-0">

        {/* DASHBOARD */}
        {activeSection === "dashboard" && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Card title="Products" value={products.length} />
              <Card title="Users" value={users.length} />
              <Card title="Orders" value={orders.length} />
              <Card title="Stock" value={totalStock} />
            </div>

            <div className="bg-white p-6 rounded-2xl shadow">
              <h2 className="font-bold mb-4">Overview</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* PRODUCTS */}
        {activeSection === "products" && (
          <>
            <div className="bg-white p-6 rounded-2xl shadow mb-6">
              <h2 className="text-xl font-bold mb-4 text-indigo-600">
                {editId ? "✏️ Edit Product" : "➕ Add Product"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title *" className="input" />
                <input value={price} onChange={e => setPrice(e.target.value)} placeholder="Price *" type="number" className="input" />
                <input value={stock} onChange={e => setStock(e.target.value)} placeholder="Stock" type="number" className="input" />
                <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" className="input" />
                <input value={image} onChange={e => setImage(e.target.value)} placeholder="Image URL" className="input md:col-span-2" />
                <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" rows={3} className="input md:col-span-2" />
              </div>

              {image && <img src={image} alt="preview" className="w-28 mt-3 rounded-lg object-cover h-20" onError={e => e.target.style.display='none'} />}

              <div className="flex gap-3 mt-4">
                <button onClick={handleProduct} disabled={loading} className="btn-primary">
                  {loading ? "Saving..." : editId ? "Update Product" : "Add Product"}
                </button>
                {editId && (
                  <button onClick={clearForm} className="px-4 py-2 rounded-xl border border-gray-300 hover:bg-gray-100">
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length === 0 && (
                <p className="text-gray-400 col-span-3 text-center py-10">No products yet. Add one above!</p>
              )}
              {products.map(p => (
                <div key={p._id} className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden">
                  <img src={p.image} alt={p.title} className="h-48 w-full object-cover" onError={e => e.target.src="https://via.placeholder.com/400"} />
                  <div className="p-4">
                    <h3 className="font-bold">{p.title}</h3>
                    <p className="text-sm text-gray-500 line-clamp-2">{p.description}</p>

                    <div className="flex justify-between mt-2">
                      <span className="text-indigo-600 font-bold">${p.price}</span>
                      <span className="text-xs text-gray-500">Stock: {p.stock}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{p.category}</p>

                    <div className="flex gap-2 mt-3">
                      <button onClick={() => editProduct(p)} className="btn-primary flex-1">Edit</button>
                      <button onClick={() => deleteProduct(p._id)} className="btn-danger flex-1">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* BANNERS */}
        {activeSection === "banners" && (
          <>
            <div className="bg-white p-6 rounded-2xl shadow mb-6">
              <h2 className="text-xl font-bold mb-4 text-indigo-600">
                {editBannerId ? "✏️ Edit Banner" : "➕ Add Banner"}
              </h2>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  value={bannerUrl}
                  onChange={e => setBannerUrl(e.target.value)}
                  placeholder="Paste Banner Image URL here..."
                  className="input flex-1"
                />
                <button onClick={handleBanner} disabled={loading} className="btn-primary whitespace-nowrap">
                  {loading ? "Saving..." : editBannerId ? "Update Banner" : "Add Banner"}
                </button>
                {editBannerId && (
                  <button onClick={() => { setBannerUrl(""); setEditBannerId(null); }} className="px-4 py-2 rounded-xl border border-gray-300">
                    Cancel
                  </button>
                )}
              </div>
              {bannerUrl && (
                <img src={bannerUrl} alt="preview" className="mt-3 h-32 rounded-lg object-cover" onError={e => e.target.style.display='none'} />
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {banners.length === 0 && (
                <p className="text-gray-400 col-span-3 text-center py-10">No banners yet. Add one above!</p>
              )}
              {banners.map(b => (
                <div key={b._id} className="bg-white p-4 rounded-xl shadow">
                  <img src={b.image} alt="banner" className="h-40 w-full object-cover rounded-lg" onError={e => e.target.src="https://via.placeholder.com/400"} />
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => editBanner(b)} className="btn-primary w-full">Edit</button>
                    <button onClick={() => deleteBanner(b._id)} className="btn-danger w-full">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* USERS */}
        {activeSection === "users" && (
          <div className="grid gap-4">
            {users.length === 0 && (
              <p className="text-gray-400 text-center py-10">No users found.</p>
            )}
            {users.map(u => (
              <div key={u._id} className="bg-white p-4 rounded-xl shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <p className="font-semibold">{u.name}</p>
                  <p className="text-sm text-gray-500">{u.email}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${u.isActive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
                    {u.isActive ? "Active" : "Blocked"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => toggleUser(u._id)} className="btn-primary">
                    {u.isActive ? "Block" : "Unblock"}
                  </button>
                  <button onClick={() => deleteUser(u._id)} className="btn-danger">Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ORDERS */}
        {activeSection === "orders" && (
          <div className="grid gap-6">
            {orders.length === 0 && (
              <p className="text-gray-400 text-center py-10">No orders yet.</p>
            )}
            {orders.map(o => (
              <div key={o._id} className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition">

                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-lg">{o.orderInfo?.name || "No Name"}</p>
                    <p className="text-sm text-gray-500">{o.orderInfo?.email}</p>
                    <p className="text-sm text-gray-500">{o.orderInfo?.phone}</p>
                  </div>

                  <div className="text-right">
                    <p className="font-bold text-indigo-600">${o.totalPrice}</p>
                    <span className={`text-xs px-2 py-1 rounded-full
                      ${o.status === "delivered" ? "bg-green-100 text-green-600" : ""}
                      ${o.status === "shipped" ? "bg-blue-100 text-blue-600" : ""}
                      ${o.status === "pending" ? "bg-yellow-100 text-yellow-600" : ""}
                      ${o.status === "cancelled" ? "bg-red-100 text-red-600" : ""}
                      ${o.status === "processing" ? "bg-purple-100 text-purple-600" : ""}
                    `}>
                      {o.status || "pending"}
                    </span>
                  </div>
                </div>

                <div className="mt-3 text-sm text-gray-600">
                  <p><b>Address:</b> {o.orderInfo?.Adress || "N/A"}</p>
                  <p><b>City:</b> {o.orderInfo?.city || "N/A"}</p>
                </div>

                <div className="mt-4 border-t pt-3">
                  <p className="font-semibold mb-2">Items:</p>
                  {o.items?.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm py-1">
                      <span>{item.title} × {item.quantity}</span>
                      <span>${item.price}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <select
                    className="border p-2 rounded-lg w-full sm:w-auto"
                    value={o.status || "pending"}
                    onChange={(e) => updateOrderStatus(o._id, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      <style>{`
        .input {
          border: 1px solid #ddd;
          padding: 10px;
          border-radius: 10px;
          width: 100%;
          outline: none;
        }
        .input:focus {
          border-color: #4f46e5;
        }
        .btn-primary {
          background: #4f46e5;
          color: white;
          padding: 8px 16px;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-primary:hover { background: #4338ca; }
        .btn-primary:disabled { background: #9ca3af; cursor: not-allowed; }
        .btn-danger {
          background: #ef4444;
          color: white;
          padding: 8px 16px;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-danger:hover { background: #dc2626; }
      `}</style>

    </div>
  );
};

const Card = ({ title, value }) => (
  <div className="bg-white p-5 rounded-2xl shadow">
    <p className="text-gray-500 text-sm">{title}</p>
    <h2 className="text-2xl font-bold text-indigo-600">{value}</h2>
  </div>
);

export default Admin;