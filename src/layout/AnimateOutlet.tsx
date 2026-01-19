import { Outlet, useLocation } from "react-router";
import { motion } from "motion/react";

const AnimateOutlet = () => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0.6 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0.6 }}
      transition={{ duration: 0.5, ease: "linear" }}
      className="h-full"
    >
      <Outlet />
    </motion.div>
  );
};

export default AnimateOutlet;
