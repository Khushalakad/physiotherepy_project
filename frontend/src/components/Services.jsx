import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Clock, CheckCircle, Calendar } from 'lucide-react';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/services');
        setServices(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching services:', error);
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const conditions = [
    "Back and Neck Pain (including slipped discs, scoliosis)",
    "Knee Pain (ACL tears, osteoarthritis)",
    "Shoulder Issues (Frozen shoulder, rotator cuff injuries)",
    "Sciatica and Nerve Compression",
    "Tennis Elbow and Golfer's Elbow",
    "Cervical and Lumbar Spondylosis",
    "Bell's Palsy and Facial Paralysis",
    "Stroke Rehabilitation",
    "Cerebral Palsy (children)",
    "Post-fracture stiffness or contractures",
    "Ankle Sprains and Ligament Injuries",
    "Arthritis-related mobility issues"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '120px 0', textAlign: 'center' }}>
        <div>Loading services...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Comprehensive physiotherapy treatments designed to help you recover, rehabilitate, and maintain optimal physical health.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Treatment Services</h2>
            <p className="section-subtitle">
              Our experienced physiotherapists offer a wide range of evidence-based treatments to address various conditions and injuries.
            </p>
          </motion.div>

          <motion.div 
            className="services-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                className="service-card"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '1rem' }}>
                  <Clock size={16} color="#667eea" />
                  <span className="service-duration">{service.duration}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Conditions Treated */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Conditions We Treat</h2>
            <p className="section-subtitle">
              We offer treatment for a wide range of musculoskeletal, neurological, and post-surgical conditions.
            </p>
          </motion.div>

          <motion.div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '1rem',
              marginTop: '3rem'
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {conditions.map((condition, index) => (
              <motion.div
                key={index}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem',
                  background: 'white',
                  borderRadius: '8px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}
                variants={itemVariants}
              >
                <CheckCircle size={20} color="#667eea" />
                <span>{condition}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Appointment Booking */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center' }}
          >
            <h2 className="section-title">Ready to Start Your Recovery?</h2>
            <p className="section-subtitle">
              Book an appointment with our experienced physiotherapists and take the first step towards better health.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              style={{ marginTop: '2rem' }}
            >
              <a href="/contact" className="cta-button">
                <Calendar size={16} style={{ marginRight: '8px' }} />
                Book Appointment
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Frequently Asked Questions</h2>
          </motion.div>

          <motion.div 
            style={{
              maxWidth: '800px',
              margin: '0 auto',
              marginTop: '3rem'
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                question: "Do I need a doctor's referral to book a session?",
                answer: "No, referrals are not required. You can directly contact us to schedule an assessment and treatment."
              },
              {
                question: "How long is each physiotherapy session?",
                answer: "Sessions typically last between 30 and 45 minutes, depending on the condition and the therapy provided."
              },
              {
                question: "Will my insurance cover physiotherapy?",
                answer: "We provide proper invoices for insurance reimbursement. It's advisable to check with your insurer about physiotherapy coverage."
              },
              {
                question: "What should I wear during my appointment?",
                answer: "Please wear loose, comfortable clothing that allows for easy movement and examination of the affected body parts."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  marginBottom: '1rem',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                }}
                variants={itemVariants}
              >
                <h3 style={{ color: '#667eea', marginBottom: '1rem' }}>{faq.question}</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services; 