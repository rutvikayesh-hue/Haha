import React from 'react';
import { motion } from 'framer-motion';
import styles from './WineProgram.module.css';

const WineProgram = () => {
  return (
    <section className={styles.section}>
      <div className={styles.background}>
        <div className={styles.overlay}></div>
        <div 
          className={styles.image}
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=2000')" }}
        />
      </div>
      <div className="container">
        <div className={styles.content}>
          <motion.span 
            className={styles.tagline}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            The Cellar
          </motion.span>
          <motion.h2 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            From Our Vineyard <br /> To Your Glass
          </motion.h2>
          <motion.p 
            className={styles.text}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Our wine program is inseparable from our food. We feature estate-grown selections alongside rare bottles from world-class producers who share our commitment to regenerative agriculture. Every pairing is a thoughtful bridge between the glass and the plate.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <button className="button button-gold">Explore the Program</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WineProgram;
