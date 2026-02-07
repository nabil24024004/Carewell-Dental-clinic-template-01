import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Phone, CheckCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import './Booking.css';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const services = [
    "General Consultation", "Root Canal Therapy", "Dental Braces", 
    "Oral Surgery", "Teeth Whitening", "Pediatric Dental Care"
  ];

  const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "03:30 PM", "05:00 PM", "07:30 PM"];

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="booking-container glass">
          <div className="booking-header">
            <h2>Book Your <span className="text-gradient">Visit</span></h2>
            <p>Select a time and date that works for you. Our team will call you to confirm.</p>
          </div>

          <div className="step-indicator">
            {[1, 2, 3].map((s) => (
              <div key={s} className={`step-dot ${step >= s ? 'active' : ''}`}>
                <span>{s}</span>
                {s < 3 && <div className="step-line" />}
              </div>
            ))}
          </div>

          <div className="form-content">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div 
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-view"
                >
                  <label className="input-label">Choose Service</label>
                  <div className="service-grid">
                    {services.map((s) => (
                      <button 
                        key={s} 
                        className={`service-option ${formData.service === s ? 'selected' : ''}`}
                        onClick={() => setFormData({...formData, service: s})}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <button 
                    className="step-btn primary" 
                    disabled={!formData.service}
                    onClick={nextStep}
                  >
                    Next Step <ChevronRight size={18} />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div 
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-view"
                >
                  <div className="date-time-box">
                    <div className="input-group">
                      <label className="input-label"><Calendar size={16} /> Select Date</label>
                      <input 
                        type="date" 
                        className="custom-input"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div className="input-group">
                      <label className="input-label"><Clock size={16} /> Select Time</label>
                      <div className="time-grid">
                        {timeSlots.map((t) => (
                          <button 
                            key={t}
                            className={`time-option ${formData.time === t ? 'selected' : ''}`}
                            onClick={() => setFormData({...formData, time: t})}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="btn-group">
                    <button className="step-btn secondary" onClick={prevStep}><ChevronLeft size={18} /> Back</button>
                    <button className="step-btn primary" disabled={!formData.date || !formData.time} onClick={nextStep}>Next Step <ChevronRight size={18} /></button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div 
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="step-view"
                >
                  <label className="input-label">Personal Details</label>
                  <div className="input-group">
                    <div className="input-wrapper">
                      <User size={18} className="input-icon" />
                      <input 
                        type="text" 
                        placeholder="Your Full Name" 
                        className="custom-input with-icon"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="input-group">
                    <div className="input-wrapper">
                      <Phone size={18} className="input-icon" />
                      <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        className="custom-input with-icon"
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          setFormData({...formData, phone: value});
                        }}
                      />
                    </div>
                  </div>
                  <div className="summary-box glass">
                    <p><strong>Service:</strong> {formData.service}</p>
                    <p><strong>Date:</strong> {formData.date} at {formData.time}</p>
                  </div>
                  <div className="btn-group">
                    <button className="step-btn secondary" onClick={prevStep}><ChevronLeft size={18} /> Back</button>
                    <button className="step-btn primary success" onClick={nextStep}>Confirm Booking <CheckCircle size={18} /></button>
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div 
                  key="step4"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="success-view"
                >
                  <div className="success-icon">🎉</div>
                  <h3>Booking Confirmed!</h3>
                  <p>Thank you, {formData.name}. Our team will contact you shortly at {formData.phone} to finalize your appointment.</p>
                  <button className="step-btn primary" onClick={() => setStep(1)}>New Booking</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Booking;
