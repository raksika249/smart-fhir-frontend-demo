import Navbar from "./components/Navbar";
import AnimatedButton from "./components/AnimatedButton";
import "./App.css";
import { motion } from "framer-motion";

function App() {
  return (
    <div className="container">

      {/* LEFT SIDE */}
      <motion.div
        className="left"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="logo-area">
          <motion.span
            className="icon"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
          >
            🧑‍⚕️
          </motion.span>

          <h1>Health Connect</h1>
        </div>

        <p>
          Securely access and manage your health records.
          Connect with providers easily.
        </p>
      </motion.div>

      {/* RIGHT SIDE */}
      <motion.div
        className="right"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <motion.div
          className="login-box"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h2>Welcome Back</h2>

          <label>Email</label>
          <input type="text" placeholder="Enter your email" />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" />

          <AnimatedButton text="Login" />

          <p className="small-text">Forgot password?</p>
        </motion.div>
      </motion.div>

    </div>
  );
}

export default App;