import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Calendar, Clock, User } from "lucide-react";
import "./Appointments.css";

const appointments = [
  {
    doctor: "Dr. Kumar",
    date: "25 March 2026",
    time: "10:30 AM",
    status: "Upcoming"
  },
  {
    doctor: "Dr. Meena",
    date: "20 March 2026",
    time: "02:00 PM",
    status: "Completed"
  }
];

export default function Appointments() {
  return (
    <Layout>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        📅 Appointments
      </motion.h1>
      

      {/* Book Button */}
      <motion.button
        className="book-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        + Book Appointment
      </motion.button>

      {/* Appointment List */}
      <div className="appointments-container">
        {appointments.map((item, index) => (
          <motion.div
            key={index}
            className="appointment-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            whileHover={{ scale: 1.03 }}
          >
            <div className="left">
              <User size={18} />
              <span className="doctor">{item.doctor}</span>
              <span className="status">{item.status}</span>
            </div>

            <div className="right">
              <div className="info">
                <Calendar size={16} />
                <span>{item.date}</span>
              </div>

              <div className="info">
                <Clock size={16} />
                <span>{item.time}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </Layout>
  );
}