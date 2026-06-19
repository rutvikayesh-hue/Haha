import React from 'react';
import { motion } from 'framer-motion';
import styles from './Philosophy.module.css';

const Philosophy = () => {
  return (
    <section className={styles.philosophy}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imageWrapper}>
            <motion.div 
              className={styles.image}
              initial={{ opacity: 0, scale: 1.1 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
              viewport={{ once: true }}
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1200')" }}
            />
          </div>
          <div className={styles.content}>
            <motion.span 
              className={styles.preTitle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              From Soil to Table
            </motion.span>
            <motion.h2 
              className={styles.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Every Ingredient Has A Story
            </motion.h2>
            <motion.p 
              className={styles.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              Our culinary journey is rooted in the fertile soil of Ontario. We work in harmony with the rhythms of the land, foraging for wild treasures and harvesting from our own gardens at their peak. Each plate is a living expression of the season, a crafted experience that honors the provenance of every element.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <button className="button">Discover Our Philosophy</button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
