import React from 'react';
import { motion } from 'framer-motion';
import styles from './TastingMenu.module.css';

const TastingMenu = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.content}>
          <motion.h2 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            The Season Writes The Menu
          </motion.h2>
          <motion.div 
            className={styles.story}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <p>
              We do not provide a list of dishes, for nature does not follow a script. Our menu is a conversation between the kitchen and the garden, evolving daily as ingredients reach their absolute peak. 
            </p>
            <p>
              When you dine with us, you are not just having a meal; you are experiencing a specific moment in the life of our farm. A mid-summer evening might bring the fleeting sweetness of sun-warmed berries, while an autumn afternoon celebrates the deep, earthy richness of the forest floor.
            </p>
            <p className={styles.cta}>
              Join us for a moment in time.
            </p>
            <button className="button button-primary">Explore The Current Harvest</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TastingMenu;
