import { AnimatePresence, motion } from "motion/react";

const FullPageLoader = () => {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0.7 }}
        transition={{ duration: 0.75, ease: "easeOut" }}
        className="bg-[url(../oxyy-bg.png)] bg-cover w-full h-screen flex justify-center items-center"
      >
        <img src="../oxyy-black-logo.png" alt="Oxyy Black Logo" />
      </motion.div>
    </AnimatePresence>
  );
};

export default FullPageLoader;
