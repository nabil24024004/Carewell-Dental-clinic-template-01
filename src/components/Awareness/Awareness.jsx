import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity, ShieldCheck, Zap, Info } from 'lucide-react';
import './Awareness.css';

const Awareness = () => {
  const awarenessItems = [
    {
      title: "Diabetes & Gum Health",
      description: "Uncontrolled diabetes promotes gum disease, which can worsen diabetic control. It's a two-way connection.",
      icon: <Activity />,
      tag: "Vital Connection"
    },
    {
      title: "Baby Bottle Caries",
      description: "Milk or juice at bedtime increases the risk of early tooth decay in infants. Protect their first teeth.",
      icon: <Heart />,
      tag: "Pediatric Care"
    },
    {
      title: "Modern Tech: Pain-Free",
      description: "We use the latest digital scanning and painless anesthesia for a stress-free dental experience.",
      icon: <Zap />,
      tag: "Technology"
    }
  ];

  return (
    <section id="services" className="awareness-section">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Educational Awareness</span>
          <h2 className="section-title">Knowledge is the First Step to <span className="text-gradient">Better Oral Health.</span></h2>
          <p className="section-sub">Inspired by our clinical mission to provide dental awareness to our community.</p>
        </div>

        <div className="awareness-grid">
          {awarenessItems.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="awareness-card glass"
            >
              <div className="card-icon-box">
                {item.icon}
              </div>
              <span className="card-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button className="learn-more">
                Read More <Info size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Awareness;
