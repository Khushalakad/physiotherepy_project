import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const [contactInfo, setContactInfo] = useState({});

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/contact');
        setContactInfo(response.data);
      } catch (error) {
        console.error('Error fetching contact info:', error);
      }
    };

    fetchContactInfo();
  }, []);

  return (
    <footer className="footer">
      <div className="footer-content">
        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3>🩺 Revive Physio</h3>
          <p>
            Professional physiotherapy services to help you recover, rehabilitate, and maintain optimal physical health. 
            Our experienced therapists are committed to your well-being.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <a href="#" style={{ marginRight: '1rem' }}>
              <Facebook size={20} />
            </a>
            <a href="#" style={{ marginRight: '1rem' }}>
              <Twitter size={20} />
            </a>
            <a href="#" style={{ marginRight: '1rem' }}>
              <Instagram size={20} />
            </a>
            <a href="#">
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3>Quick Links</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/">Home</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/services">Services</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/therapists">Therapists</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3>Services</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/services">Manual Therapy</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/services">Dry Needling</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/services">Electrotherapy</a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              <a href="/services">Sports Rehabilitation</a>
            </li>
          </ul>
        </motion.div>

        <motion.div
          className="footer-section"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3>Contact Info</h3>
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
              <MapPin size={16} style={{ marginRight: '0.5rem' }} />
              <span>{contactInfo.address}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
              <Phone size={16} style={{ marginRight: '0.5rem' }} />
              <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
              <Mail size={16} style={{ marginRight: '0.5rem' }} />
              <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Clock size={16} style={{ marginRight: '0.5rem' }} />
              <span>{contactInfo.hours}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 Revive Physiotherapy & Wellness. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer; 