import React from "react";
import { motion } from "framer-motion";

const services = [
  "Diseño Web",
  "Landing Pages",
  "Branding",
  "Consultoría Digital",
];

const Services = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-black">
      <motion.h2
        className="text-4xl font-bold mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Nuestros Servicios
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            className="bg-gray-900 p-6 rounded-xl text-center hover:scale-105 transition"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold">{service}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
