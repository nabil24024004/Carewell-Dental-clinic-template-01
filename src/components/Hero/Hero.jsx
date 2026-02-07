import { motion } from 'framer-motion';
import { ChevronRight, Activity, ShieldCheck, Clock, Building2, Sparkles } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="hero-text"
        >
          <div className="badge animate-subtle">
            <Activity size={16} /> 24/7 Professional Dental Care
          </div>
          <h1 className="hero-title">
            Precision Care for your <br />
            <span className="text-gradient">Perfect Smile.</span>
          </h1>
          <p className="hero-description">
            Experience world-class dentistry at Carewell Dental Clinic. From routine checkups to
            advanced oral surgery, we combine clinical expertise with a human touch to ensure
            your smile stays healthy and beautiful.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-icon-wrapper">
                <ShieldCheck className="stat-icon" size={24} />
              </div>
              <div>
                <strong>100%</strong>
                <span>Recommended</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon-wrapper">
                <Clock className="stat-icon" size={24} />
              </div>
              <div>
                <strong>24/7</strong>
                <span>Support</span>
              </div>
            </div>
          </div>

          <div className="hero-actions">
            <a href="#booking" className="primary-btn">
              Book Appointment <ChevronRight size={20} />
            </a>
            <a href="#services" className="secondary-btn">View Services</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="hero-image-container"
        >
          <div className="image-blob">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070"
              alt="Professional Dental Surgery"
              className="main-hero-img"
            />
          </div>
          {/* Decorative Elements */}
          <div className="floating-card c1 glass">
            <div className="icon-badge">
              <Building2 size={20} />
            </div>
            <div>
              <p className="card-title">Top Rated</p>
              <p className="card-sub">In Dania, Dhaka</p>
            </div>
          </div>
          <div className="floating-card c2 glass">
            <div className="icon-badge pink">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="card-title">Modern Tech</p>
              <p className="card-sub">Pain-free clinic</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
