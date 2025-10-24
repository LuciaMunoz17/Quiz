import React from "react";
import { motion } from "framer-motion";
import "./StartScreen.css";

const StartScreen = ({ onStart }) => {
  return (
    <motion.div
      className="start-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.h1
        className="title"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        Quiz de Preguntas
      </motion.h1>

      <motion.button
        className="start-btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={onStart}
      >
        Comenzar
      </motion.button>
    </motion.div>
  );
};

export default StartScreen;
