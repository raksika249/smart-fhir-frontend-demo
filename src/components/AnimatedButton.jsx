import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./AnimatedButton.css";

function AnimatedButton({ text }) {
  const navigate = useNavigate();

  return (
    <motion.button
      className="animated-btn"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => navigate("/dashboard")}
    >
      {text}
    </motion.button>
  );
}

export default AnimatedButton;