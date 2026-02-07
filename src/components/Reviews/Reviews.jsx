import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, User } from 'lucide-react';
import './Reviews.css';

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "Professional",
    content: "The most painless root canal I've ever had. The technology they use is incredible, and the atmosphere doesn't feel like a scary clinic at all.",
    rating: 5,
    tag: "Root Canal"
  },
  {
    name: "Ahmed Rayhan",
    role: "Local Business Owner",
    content: "Professional, clean, and modern. Finally a clinic in Dhaka that feels truly international. Their preventive care advice really helped me.",
    rating: 5,
    tag: "General Checkup"
  },
  {
    name: "Maria Khan",
    role: "Parent",
    content: "They were wonderful with my 5-year-old daughter. She wasn't scared for a moment. The pediatric care here is top-notch!",
    rating: 5,
    tag: "Pediatric Care"
  }
];

const Reviews = () => {
  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="reviews-header">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Trusted by the <span className="text-gradient">Community</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            Join 500+ satisfied patients who have experienced our prismatic approach to healthcare.
          </motion.p>
        </div>

        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              className="review-card glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="review-top">
                <Quote className="quote-icon" size={24} />
                <div className="rating-stars">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="var(--color-accent-pink)" color="var(--color-accent-pink)" />
                  ))}
                </div>
              </div>
              
              <p className="review-text">"{review.content}"</p>
              
              <div className="review-footer">
                <div className="user-avatar">
                  <User size={20} />
                </div>
                <div className="user-info">
                  <span className="user-name">{review.name}</span>
                  <span className="user-role">{review.role}</span>
                </div>
                <span className="review-tag">{review.tag}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="reviews-stats glass"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="stat-item">
            <span className="stat-value">4.9/5</span>
            <span className="stat-label">Google Rating</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">100%</span>
            <span className="stat-label">Recommendation</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-value">24/7</span>
            <span className="stat-label">Support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Reviews;
