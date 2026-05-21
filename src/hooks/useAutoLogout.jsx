import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const useAutoLogout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const data = localStorage.getItem("user");
        if (!data) return;

        const user = JSON.parse(data);

        // 🔥 fetch all users (reuse existing API)
        const res = await axios.get("https://shopzone-ebon-xi.vercel.app/getAllUsers", {
          params: {
            email: user.email,
            role: user.role,
          },
        });

        const users = res.data.data || [];

        // 🔍 check current user status
        const currentUser = users.find((u) => u._id === user._id);

        if (currentUser && currentUser.isActive === false) {
          localStorage.clear();
          toast.error("Your account has been blocked by admin");
          navigate("/login");
        }

      } catch (err) {
        console.log("AUTO LOGOUT ERROR:", err);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [navigate]);
};

export default useAutoLogout;