import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { FileText, Calendar, Link2 } from "lucide-react";

function Dashboard() {
  return (
    <Layout>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        👋 Welcome Back!
      </motion.h1>

      <motion.div
        className="card-container"
        initial="hidden"
        animate="visible"
        variants={{
          visible: {
            transition: { staggerChildren: 0.2 }
          }
        }}
      >
        {[ 
          { icon: <FileText />, title: "Records", desc: "View your health data" },
          { icon: <Calendar />, title: "Appointments", desc: "Manage visits" },
          { icon: <Link2 />, title: "Connect", desc: "Link EHR systems" }
        ].map((item, i) => (
          <motion.div
            key={i}
            className="card"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            whileHover={{ scale: 1.05 }}
          >
            {item.icon}
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}

      </motion.div>

    </Layout>
  );
}

export default Dashboard;