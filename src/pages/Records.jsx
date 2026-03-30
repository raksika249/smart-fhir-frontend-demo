import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { useState } from "react";
import "./Records.css";
import HealthChart from "../components/HealthChart";

export default function Records() {
  const [showChart, setShowChart] = useState(false);

  const handleUpload = () => {
    // simulate upload
    setShowChart(true);
  };

  return (
    <Layout>

      <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        📄 Health Records
      </motion.h1>

      {/* Upload Button */}
      <button onClick={handleUpload} className="upload-btn" >
        
        Upload Medical Report
      </button>

      {/* Show Chart After Upload */}
      {showChart && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginTop: "30px" }}
        >
          <h3>📊 Patient Vitals Overview</h3>
          <HealthChart />
        </motion.div>
      )}

    </Layout>
  );
}