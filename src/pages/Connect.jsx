import { motion } from "framer-motion";

export default function Connect() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        🔗 Connect EHR Provider
      </h1>

      <div className="space-y-4">
        {["Epic", "Cerner", "Allscripts"].map((provider, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            className="w-full bg-green-500 text-white p-3 rounded-xl"
          >
            Connect to {provider}
          </motion.button>
        ))}
      </div>
    </div>
  );
}