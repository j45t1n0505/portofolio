import { motion } from "framer-motion";

export default function GlowCard({ children }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        boxShadow: "0 0 30px #ff003c"
      }}
      className="p-6 rounded-2xl border border-red-900/30 bg-white/5 backdrop-blur-glass transition-all"
    >
      {children}
    </motion.div>
  );
}
