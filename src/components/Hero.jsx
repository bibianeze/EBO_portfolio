import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Frontend Web Developer
        </h1>
        <p className="text-gray-400 text-lg md:text-xl mb-10">
          I build modern, responsive, and user-focused interfaces using React
          and modern frontend technologies.
        </p>

        <div className="flex justify-center gap-4">
          <a href="#projects" className="bg-primary px-6 py-3 rounded-lg">
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-gray-700 px-6 py-3 rounded-lg"
          >
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}