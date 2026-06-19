import React from 'react';
import { motion } from 'framer-motion';
import styles from './PrivateDining.module.css';

const PrivateDining = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <motion.span 
              className={styles.tagline}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              Exclusivity
            </motion.span>
            <motion.h2 
              className={styles.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              Celebrate Life's Important Moments
            </motion.h2>
            <motion.p 
              className={styles.text}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              viewport={{ once: true }}
            >
              For intimate gatherings and milestone celebrations, we offer custom-curated private dining experiences. Our team will work with you to design a journey that reflects your unique occasion, set against the backdrop of our serene vineyard.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <button className="button button-primary">Inquire for Private Events</button>
            </motion.div>
          </div>
          <div className={styles.imageWrapper}>
            <motion.div 
              className={styles.image}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2 }}
              viewport={{ once: true }}
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1550966841-3ee714487440?auto=format&fit=crop&q=80&w=1200')" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivateDining;
