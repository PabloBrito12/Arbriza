import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center relative overflow-hidden">
      <motion.div
        className="absolute w-full h-full top-0 left-0 bg-gradient-to-r from-gray-900 via-black to-gray-900"
        animate={{ opacity: [0, 1] }}
        transition={{ duration: 2 }}
      ></motion.div>

      <motion.h1
        className="text-5xl md:text-7xl font-bold z-10 text-center"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Innovación y Diseño Digital
      </motion.h1>

      <motion.p
        className="mt-4 text-xl md:text-2xl z-10 text-center"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        Creamos experiencias web únicas para tu negocio
      </motion.p>

      <motion.button
        className="mt-8 px-8 py-3 bg-green-500 rounded-lg hover:bg-green-600 transition"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        Conócenos
      </motion.button>

      <div className="absolute bottom-0 w-full h-64 md:h-96 bg-gray-800 z-0">
        {/* Aquí puedes poner un mockup o imagen */}
      </div>
    </section>
  );
};

export default Hero;
