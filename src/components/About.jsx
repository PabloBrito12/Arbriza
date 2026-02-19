import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-gray-900">
      <motion.h2
        className="text-4xl font-bold mb-6 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Quiénes Somos
      </motion.h2>
      <motion.p
        className="text-center max-w-2xl mx-auto text-gray-300 mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        Somos Arbriza Agency, una agencia de diseño digital enfocada en innovación, creatividad y soluciones personalizadas para tu negocio.
      </motion.p>

      <div className="flex flex-wrap justify-center gap-6">
        {["Creatividad", "Innovación", "Confianza"].map((value, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-800 p-6 rounded-lg text-center w-48 hover:scale-105 transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {value}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
