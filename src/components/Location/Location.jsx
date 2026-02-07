import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import './Location.css';

const Location = () => {
  return (
    <section id="location" className="location-section">
      <div className="container">
        <div className="location-grid">
          <div className="location-info">
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Visit Our <span className="text-gradient">Clinic</span>
            </motion.h2>
            <motion.p
              className="location-desc"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Conveniently located in Dania, Dhaka. Our state-of-the-art facility is designed for your comfort and safety.
            </motion.p>

            <div className="contact-details">
              <motion.div 
                className="contact-item"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="icon-box"><MapPin size={24} /></div>
                <div>
                  <h4>Address</h4>
                  <p>123 Dania Main Road, Dania, Dhaka 1236, Bangladesh</p>
                </div>
              </motion.div>

              <motion.div 
                className="contact-item"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="icon-box"><Phone size={24} /></div>
                <div>
                  <h4>Phone / WhatsApp</h4>
                  <p>+880 1XXX-XXXXXX</p>
                </div>
              </motion.div>

              <motion.div 
                className="contact-item"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <div className="icon-box"><Clock size={24} /></div>
                <div>
                  <h4>Opening Hours</h4>
                  <p>Sat - Thu: 4:30 PM - 10:30 PM</p>
                  <p>Friday: By Appointment Only</p>
                </div>
              </motion.div>
            </div>

            <motion.a 
              href="https://maps.google.com" 
              target="_blank" 
              className="directions-btn"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              Get Directions <ExternalLink size={18} />
            </motion.a>
          </div>

          <motion.div 
            className="map-container glass"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            {/* Mock map interface - in a real app, this would be a Google Map component */}
            <div className="mock-map">
              <div className="map-overlay">
                <div className="marker-pulse">
                  <div className="marker-core" />
                </div>
                <div className="location-pin-card glass">
                  <strong>Carewell Dental</strong>
                  <span>Clinic • Dania</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
