import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    text: "A transformational experience that redefined my understanding of Ontario's terroir. Every course felt like a discovery.",
    author: "International Gastronomer",
    rating: 5
  },
  {
    text: "The perfect marriage of land and craft. Pearl Morissette is more than a restaurant; it's a living expression of place.",
    author: "Culinary Critic",
    rating: 5
  },
  {
    text: "Thoughtful hospitality and a menu that truly honors the season. An unforgettable journey from start to finish.",
    author: "Michelin Guide Review",
    rating: 5
  }
];

const Testimonials = () => {
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.carousel}>
          <AnimatePresence mode="wait">
            <motion.div 
              key={index}
              className={styles.slide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.8 }}
            >
              <div className={styles.stars}>
                {[...Array(testimonials[index].rating)].map((_, i) => (
                  <span key={i} className={styles.star}>★</span>
                ))}
              </div>
              <blockquote className={styles.quote}>
                "{testimonials[index].text}"
              </blockquote>
              <cite className={styles.author}>
                {testimonials[index].author}
              </cite>
            </motion.div>
          </AnimatePresence>
          <div className={styles.dots}>
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                className={`${styles.dot} ${i === index ? styles.active : ''}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
