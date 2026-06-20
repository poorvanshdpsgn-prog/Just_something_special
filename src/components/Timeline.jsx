import "./Timeline.css";
import { motion } from "framer-motion";

export default function Timeline() {
  return (
    <section id="timeline" className="timeline">

      <h2>Our Journey 📖</h2>

      <div className="items">

        <motion.div className="item" whileInView={{opacity:1,x:0}} initial={{opacity:0,x:-50}}>
          <h3>👶 Childhood</h3>
          <p>Growing up under your guidance and care.</p>
        </motion.div>

        <motion.div className="item" whileInView={{opacity:1,x:0}} initial={{opacity:0,x:50}}>
          <h3>📚 School Days</h3>
          <p>Learning discipline, values, and life lessons from you.</p>
        </motion.div>

        <motion.div className="item" whileInView={{opacity:1,x:0}} initial={{opacity:0,x:-50}}>
          <h3>🏠 Family Time</h3>
          <p>All the moments, laughter, and support you gave me.</p>
        </motion.div>

        <motion.div className="item" whileInView={{opacity:1,x:0}} initial={{opacity:0,x:50}}>
          <h3>💪 Growth</h3>
          <p>Becoming stronger, more confident, and independent because of you.</p>
        </motion.div>

        <motion.div className="item" whileInView={{opacity:1,x:0}} initial={{opacity:0,x:-50}}>
          <h3>❤️ Today</h3>
          <p>This website is just a small way to say thank you.</p>
        </motion.div>

      </div>

    </section>
  );
}