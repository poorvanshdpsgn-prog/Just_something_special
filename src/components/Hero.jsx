import "./Hero.css";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="hero">

      <motion.h1

        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        transition={{duration:1}}

      >

        Happy Father's Day

      </motion.h1>

      <motion.p

        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        transition={{delay:.5,duration:1}}

      >

        To the man who taught me<br/>

        to dream,<br/>

        to build,<br/>

        and to never give up.

      </motion.p>

      <motion.a

        href="#about"

        initial={{opacity:0}}
        animate={{opacity:1}}

        transition={{delay:1.2}}

        className="btn"

      >

        Our Journey →

      </motion.a>

    </section>
  );
}