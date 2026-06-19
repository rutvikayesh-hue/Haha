import React from 'react';
import { motion } from 'framer-motion';
import styles from './Gallery.module.css';

const images = [
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1550966841-3ee714487440?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1504275107627-0c2ba7a43dba?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1200'
];

const Gallery = () => {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {images.map((img, index) => (
          <motion.div 
            key={index}
            className={styles.item}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div 
              className={styles.image}
              style={{ backgroundImage: `url(${img})` }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
