import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Award, Clock, MapPin, Phone, Mail } from 'lucide-react';

const Therapists = () => {
  const [therapists, setTherapists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTherapists = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/therapists');
        setTherapists(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching therapists:', error);
        setLoading(false);
      }
    };

    fetchTherapists();
  }, []);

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
        <div>Loading therapists...</div>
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
            Meet Our Therapists
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our licensed physiotherapists are committed to patient care, continuous learning, and evidence-based treatment.
          </motion.p>
        </div>
      </section>

      {/* Therapists Grid */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Expert Team</h2>
            <p className="section-subtitle">
              Meet our experienced physiotherapists who are dedicated to helping you achieve optimal recovery and wellness.
            </p>
          </motion.div>

          <motion.div 
            className="therapists-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {therapists.map((therapist) => (
              <motion.div
                key={therapist.id}
                className="therapist-card"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <img src={therapist.image} alt={therapist.name} className="therapist-image" />
                <div className="therapist-info">
                  <h3 className="therapist-name">{therapist.name}</h3>
                  <p className="therapist-qualification">{therapist.qualification}</p>
                  <p className="therapist-experience">
                    <Clock size={16} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
                    {therapist.experience} experience
                  </p>
                  <p className="therapist-specialization">
                    <strong>Specializations:</strong> {therapist.specialization}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Why Choose Our Therapists?</h2>
            <p className="section-subtitle">
              Our team of physiotherapists brings together expertise, compassion, and evidence-based practice.
            </p>
          </motion.div>

          <motion.div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                title: "Licensed Professionals",
                description: "All our therapists are fully licensed and registered with the appropriate regulatory bodies.",
                icon: "🏥"
              },
              {
                title: "Evidence-Based Practice",
                description: "We use the latest research and evidence-based techniques to ensure the best outcomes for our patients.",
                icon: "📚"
              },
              {
                title: "Personalized Care",
                description: "Each treatment plan is tailored to your specific needs, goals, and medical history.",
                icon: "🎯"
              },
              {
                title: "Continuous Education",
                description: "Our therapists regularly attend workshops and training to stay updated with the latest techniques.",
                icon: "📖"
              },
              {
                title: "Compassionate Approach",
                description: "We understand that recovery can be challenging and provide emotional support throughout your journey.",
                icon: "❤️"
              },
              {
                title: "Modern Equipment",
                description: "Our clinic is equipped with the latest physiotherapy equipment and technology.",
                icon: "⚡"
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  textAlign: 'center',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
                }}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Treatment Approach */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Treatment Approach</h2>
            <p className="section-subtitle">
              We follow a comprehensive approach to physiotherapy that focuses on your overall well-being.
            </p>
          </motion.div>

          <motion.div 
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem',
              marginTop: '3rem'
            }}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                step: "01",
                title: "Assessment",
                description: "Comprehensive evaluation of your condition, medical history, and treatment goals."
              },
              {
                step: "02",
                title: "Diagnosis",
                description: "Accurate diagnosis of your condition and identification of underlying causes."
              },
              {
                step: "03",
                title: "Treatment Plan",
                description: "Personalized treatment plan designed specifically for your needs and recovery goals."
              },
              {
                step: "04",
                title: "Treatment",
                description: "Evidence-based treatment using the most effective techniques and modalities."
              },
              {
                step: "05",
                title: "Progress Monitoring",
                description: "Regular assessment of your progress and adjustment of treatment as needed."
              },
              {
                step: "06",
                title: "Prevention",
                description: "Education and guidance to prevent future injuries and maintain optimal health."
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                style={{
                  background: 'white',
                  padding: '2rem',
                  borderRadius: '15px',
                  boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                  position: 'relative'
                }}
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  marginBottom: '1rem'
                }}>
                  {step.step}
                </div>
                <h3 style={{ color: '#333', marginBottom: '1rem' }}>{step.title}</h3>
                <p style={{ color: '#666', lineHeight: '1.6' }}>{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Book Appointment */}
      <section className="section" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center' }}
          >
            <h2 className="section-title" style={{ color: 'white' }}>Ready to Meet Our Therapists?</h2>
            <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Book an appointment with our experienced physiotherapists and start your journey to recovery today.
            </p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              style={{ marginTop: '2rem' }}
            >
              <a href="/contact" className="cta-button" style={{ background: 'white', color: '#667eea' }}>
                Book Your Appointment
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Therapists; 