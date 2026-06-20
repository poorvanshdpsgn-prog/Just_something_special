import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Message.css";
import confetti from "canvas-confetti";

export default function Message() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [done, setDone] = useState(false);

  const fullText = `Dear Dad ❤️

Thank you for everything you’ve done for me.

You are the reason I dream bigger, work harder, and never give up.

This website is just a small attempt to show how much I love and respect you.

Happy Father’s Day ❤️`;

  // ✍️ TYPEWRITER EFFECT
  useEffect(() => {
    if (!open) return;

    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;

      if (i > fullText.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [open]);

  // 🎉 CONFETTI EFFECT (CORRECT PLACE)
  useEffect(() => {
    if (done) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [done]);

  return (
    <section className="message">
      <h2 className="title">💌 A Letter From My Heart</h2>

      <AnimatePresence>
        {!open ? (
          <motion.div
            className="envelope"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setOpen(true)}
          >
            ✉️ Open Your Letter
          </motion.div>
        ) : (
          <motion.div
            className="paper"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <pre>{text}</pre>

            {done && (
              <motion.div
                className="heart"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                ❤️❤️❤️
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}