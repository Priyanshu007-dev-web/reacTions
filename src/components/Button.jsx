import { motion } from "framer-motion";

export default function CustomButton() {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: "0px 0px 25px rgba(168, 85, 247, 0.8)",
      }}
      whileTap={{ scale: 0.95 }}
      className="
        flex items-center gap-3
        px-8 py-3
        rounded-full
        text-white font-medium
        bg-gradient-to-r from-purple-500 via-violet-500 to-purple-600
        shadow-lg
        cursor-pointer
      "
    >
      View Projects
      <motion.span
        whileHover={{ x: 6 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        →
      </motion.span>
    </motion.button>
  );
}
export { CustomButton }