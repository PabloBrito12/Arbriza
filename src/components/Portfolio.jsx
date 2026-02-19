import React from "react";
import { motion } from "framer-motion";

const projects = [1, 2, 3, 4];

const Portfolio = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-gray-900">
      <motion.h2
        className="text-4xl font-bold mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Proyectos Destacados
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((proj, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-800 h-48 rounded-lg relative overflow-hidden hover:scale-105 transition"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gray-700 flex items-center justify-center opacity-0 hover:opacity-100 transition">
              <p className="text-white font-semibold">Proyecto {proj}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
