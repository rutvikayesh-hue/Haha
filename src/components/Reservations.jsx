import React from 'react';
import { motion } from 'framer-motion';
import styles from './Reservations.module.css';

const Reservations = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.content}>
          <motion.h2 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Reservations Are Limited
          </motion.h2>
          <motion.p 
            className={styles.text}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            Due to our commitment to intimacy and the seasonal nature of our harvest, availability is highly limited. We recommend planning your experience well in advance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <button className="button button-gold">Reserve Your Table</button>
          </motion.div>
          <div className={styles.info}>
            <p>Booking for next season opens on the first of next month.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reservations;
