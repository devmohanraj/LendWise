import { motion as Motion } from "framer-motion";

function Card({ children, className = "", delay = 0 }) {
  return (
    <Motion.div
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-2xl border border-zinc-200/80 bg-white/90 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-zinc-300/80 dark:border-zinc-800/80 dark:bg-zinc-900/85 dark:hover:border-zinc-700/80 ${className}`}
      initial={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.28, delay }}
    >
      {children}
    </Motion.div>
  );
}

export default Card;
