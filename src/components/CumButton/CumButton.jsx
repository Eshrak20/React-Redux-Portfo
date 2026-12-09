import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const CumButton = ({ path, title, onClick, loading = false, align = "center", buttonClassName = "" }) => {
  const ButtonContent = (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      onClick={onClick}
      disabled={loading}
      className={`site-button site-button-primary group relative gap-3 overflow-hidden lg:px-10 ${buttonClassName}`}
    >
      {/* Text */}
      <span className="relative z-10 flex items-center gap-2 text-[16px] font-bold uppercase tracking-widest">
        {loading ? "Processing..." : title}

        <ArrowUpRight
          size={18}
          className={`transition-transform duration-300 ${
            loading
              ? "animate-pulse"
              : "group-hover:translate-x-1 group-hover:-translate-y-1"
          }`}
        />
      </span>

      {/* Hover Background */}
      <div className="absolute inset-0 -translate-y-full bg-foreground transition-transform duration-300 group-hover:translate-y-0" />
    </motion.button>
  );

  return (
    <motion.div
      className={`mt-10 ${align === "left" ? "text-left" : "text-center"}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.5 }}
    >
      {path ? <Link to={path}>{ButtonContent}</Link> : ButtonContent}
    </motion.div>
  );
};

export default CumButton;
