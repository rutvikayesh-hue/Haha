import React from 'react';
import { motion } from 'framer-motion';
import styles from './Recognition.module.css';

const awards = [
  "Two Michelin Stars",
  "Michelin Green Star",
  "Canada's 100 Best Restaurants",
  "Relais & Châteaux Member",
  "World's 50 Best Discovery"
];

const Recognition = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <motion.div 
          className={styles.content}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <span className={styles.tagline}>Accolades</span>
          <h2 className={styles.title}>Internationally Celebrated</h2>
          <div className={styles.list}>
            {awards.map((award, index) => (
              <motion.div 
                key={index}
                className={styles.award}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className={styles.star}>★</span>
                {award}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Recognition;
