import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="py-20 px-6 md:px-20 bg-black">
      <motion.h2
        className="text-4xl font-bold mb-10 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Contáctanos
      </motion.h2>

      <form className="max-w-xl mx-auto flex flex-col gap-6">
        <input
          type="text"
          placeholder="Nombre"
          className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700"
        />
        <input
          type="email"
          placeholder="Email"
          className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700"
        />
        <textarea
          placeholder="Mensaje"
          className="p-3 rounded-lg bg-gray-900 text-white border border-gray-700"
        />
        <motion.button
          type="submit"
          className="bg-green-500 py-3 rounded-lg hover:bg-green-600 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Enviar
        </motion.button>
      </form>
    </section>
  );
};

export default Contact;
