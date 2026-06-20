import "./About.css";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="about">

      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >

        <h2>❤️ My Hero</h2>

        <p>
          Every lesson you've taught me,
          every sacrifice you've made,
          every challenge you've helped me overcome
          has shaped the person I am becoming today.
        </p>

      </motion.div>

    </section>
  );
}