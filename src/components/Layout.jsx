import { motion } from "framer-motion";
import { FileText, Calendar, Home, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

const hour = new Date().getHours();
const greeting =
  hour < 12 ? "Good Morning ☀️" :
  hour < 18 ? "Good Afternoon 🌤️" :
  "Good Evening 🌙";

function Layout({ children }) {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <motion.div
        className="sidebar"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
      >
        <p className="logo">{greeting}, Patient 👋</p>

        <div className="menu">
          <div className="menu-item" onClick={() => navigate("/dashboard")}>
            <Home size={20} />
            <span>Dashboard</span>
          </div>

          <div className="menu-item" onClick={() => navigate("/records")}>
            <FileText size={20} />
            <span>Records</span>
          </div>

          <div className="menu-item" onClick={() => navigate("/appointments")}>
            <Calendar size={20} />
            <span>Appointments</span>
          </div>

          <div className="menu-item" onClick={() => navigate("/profile")}>
            <User size={20} />
            <span>Profile</span>
          </div>
        </div>
      </motion.div>

      {/* MAIN */}
      <div className="main">

        {/* TOPBAR */}
        <div className="topbar">
          <h2>Health Connect</h2>
          <div className="user">👩‍⚕️ Patient</div>
        </div>

        {/* DYNAMIC CONTENT */}
        <motion.div
          className="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {children}
        </motion.div>

      </div>
    </div>
  );
}

export default Layout;