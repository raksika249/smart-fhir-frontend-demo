import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { User, Calendar, FileText, Stethoscope, Activity } from "lucide-react";
import "./Profile.css";

export default function Profile() {
  return (
    <Layout>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        👤 Patient Profile
      </motion.h1>

      <div className="profile-container">

        {/* LEFT CARD */}
        <motion.div
          className="profile-card"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <User size={40} />
          <h2>Raksika S</h2>
          <p className="role">Patient ID: #HC12345</p>
        </motion.div>

        {/* RIGHT DETAILS */}
        <div className="details">

          {/* Admission */}
          <motion.div className="detail-card" whileHover={{ scale: 1.03 }}>
            <Calendar />
            <div>
              <h4>Admission Date</h4>
              <p>12 March 2026</p>
            </div>
          </motion.div>

          {/* Medical History */}
          <motion.div className="detail-card" whileHover={{ scale: 1.03 }}>
            <FileText />
            <div>
              <h4>Medical History</h4>
              <p>Diabetes, Hypertension</p>
            </div>
          </motion.div>

          {/* Doctor */}
          <motion.div className="detail-card" whileHover={{ scale: 1.03 }}>
            <Stethoscope />
            <div>
              <h4>Doctor Assigned</h4>
              <p>Dr. Kumar</p>
            </div>
          </motion.div>

          {/* Nurse */}
          <motion.div className="detail-card" whileHover={{ scale: 1.03 }}>
            <User />
            <div>
              <h4>Nurse</h4>
              <p>Nurse Priya</p>
            </div>
          </motion.div>

          {/* Treatment */}
          <motion.div className="detail-card full" whileHover={{ scale: 1.03 }}>
            <Activity />
            <div>
              <h4>Current Treatment</h4>
              <p>Insulin Therapy, Daily Monitoring</p>
            </div>
          </motion.div>

        </div>

      </div>

    </Layout>
  );
}