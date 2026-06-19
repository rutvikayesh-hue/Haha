import React from 'react';
import { motion } from 'framer-motion';
import styles from './SignatureExperience.module.css';

const experiences = [
  {
    title: 'The Land',
    description: 'Our estate vineyard and farm provide the foundation for everything we do.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200'
  },
  {
    title: 'The Craft',
    description: 'Traditional techniques meet modern curiosity in our kitchen and cellar.',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1200'
  },
  {
    title: 'The Hospitality',
    description: 'Warm, intuitive service that anticipates every moment of your journey.',
    image: 'https://images.unsplash.com/photo-1550966841-3ee714487440?auto=format&fit=crop&q=80&w=1200'
  }
];

const SignatureExperience = () => {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <motion.span 
          className={styles.tagline}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          One Experience. Three Expressions.
        </motion.span>
      </div>
      <div className={styles.grid}>
        {experiences.map((exp, index) => (
          <motion.div 
            key={index} 
            className={styles.card}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <div className={styles.imageWrapper}>
              <div 
                className={styles.image}
                style={{ backgroundImage: `url(${exp.image})` }}
              />
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{exp.title}</h3>
                <p className={styles.cardDescription}>{exp.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SignatureExperience;
