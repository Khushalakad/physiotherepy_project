import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Star, ArrowRight, Calendar, Clock, MapPin, Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react';

const Home = () => {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [contactInfo, setContactInfo] = useState({});
  const [currentBanner, setCurrentBanner] = useState(0);

  // Banner data
  const banners = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Expert Physiotherapy Care",
      subtitle: "Professional treatment for your recovery journey",
      cta: "Book Appointment"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Modern Treatment Facilities",
      subtitle: "State-of-the-art equipment for optimal results",
      cta: "Our Services"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Experienced Therapists",
      subtitle: "Meet our qualified physiotherapy experts",
      cta: "Meet Our Team"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Personalized Treatment Plans",
      subtitle: "Tailored care for your specific needs and goals",
      cta: "Learn More"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      title: "Sports Injury Rehabilitation",
      subtitle: "Get back to your active lifestyle faster",
      cta: "View Services"
    }
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, testimonialsRes, blogRes, contactRes] = await Promise.all([
          axios.get('http://localhost:5000/api/services'),
          axios.get('http://localhost:5000/api/testimonials'),
          axios.get('http://localhost:5000/api/blog'),
          axios.get('http://localhost:5000/api/contact')
        ]);
        
        setServices(servicesRes.data.slice(0, 6));
        setTestimonials(testimonialsRes.data);
        setBlogPosts(blogRes.data.slice(0, 3));
        setContactInfo(contactRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  // Auto-scroll banner
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [banners.length]);

  const nextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const prevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToBanner = (index) => {
    setCurrentBanner(index);
  };

  // Touch/swipe functionality
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextBanner();
    }
    if (isRightSwipe) {
      prevBanner();
    }
  };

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

  return (
    <div>
      {/* Banner Slider */}
      <section className="banner-slider">
        <div 
          className="banner-container"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {banners.map((banner, index) => (
            <motion.div
              key={banner.id}
              className={`banner-slide ${index === currentBanner ? 'active' : ''}`}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ 
                opacity: index === currentBanner ? 1 : 0,
                scale: index === currentBanner ? 1 : 1.1
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="banner-image">
                <img src={banner.image} alt={banner.title} />
                <div className="banner-overlay"></div>
              </div>
              <div className="banner-content">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ 
                    opacity: index === currentBanner ? 1 : 0,
                    y: index === currentBanner ? 0 : 30
                  }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="banner-title"
                >
                  {banner.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: index === currentBanner ? 1 : 0,
                    y: index === currentBanner ? 0 : 20
                  }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="banner-subtitle"
                >
                  {banner.subtitle}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ 
                    opacity: index === currentBanner ? 1 : 0,
                    y: index === currentBanner ? 0 : 20
                  }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Link to="/contact" className="banner-cta">
                    {banner.cta}
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
          
          {/* Navigation Arrows */}
          <button className="banner-nav prev" onClick={prevBanner}>
            <ChevronLeft size={24} />
          </button>
          <button className="banner-nav next" onClick={nextBanner}>
            <ChevronRight size={24} />
          </button>
          
          {/* Dots Indicator */}
          <div className="banner-dots">
            {banners.map((_, index) => (
              <button
                key={index}
                className={`banner-dot ${index === currentBanner ? 'active' : ''}`}
                onClick={() => goToBanner(index)}
              />
            ))}
          </div>
          
          {/* Progress Bar */}
          <div className="banner-progress">
            <div 
              className="banner-progress-bar"
              style={{ 
                width: `${((currentBanner + 1) / banners.length) * 100}%`,
                transition: 'width 0.1s linear'
              }}
            />
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Expert Physiotherapy Care
            <br />
            <span style={{ color: '#f0f0f0' }}>for a Healthier You</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Professional physiotherapy services to help you recover, rehabilitate, and maintain optimal physical health. 
            Our experienced therapists are committed to your well-being.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link to="/contact" className="cta-button">
              Book Appointment
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive physiotherapy treatments tailored to your specific needs and recovery goals.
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
                <span className="service-duration">{service.duration}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginTop: '3rem' }}
          >
            <Link to="/services" className="cta-button">
              View All Services <ArrowRight size={16} style={{ marginLeft: '8px' }} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-subtitle">
              Real stories from patients who have experienced the benefits of our physiotherapy treatments.
            </p>
          </motion.div>

          <motion.div 
            className="testimonials-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                className="testimonial-card"
                variants={itemVariants}
              >
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">{testimonial.name}</div>
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#ffd700" />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Health Tips & Blog</h2>
            <p className="section-subtitle">
              Stay informed with our latest health tips, exercise guides, and physiotherapy insights.
            </p>
          </motion.div>

          <motion.div 
            className="blog-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {blogPosts.map((post) => (
              <motion.div
                key={post.id}
                className="blog-card"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <img src={post.image} alt={post.title} className="blog-image" />
                <div className="blog-content">
                  <h3 className="blog-title">{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-date">{new Date(post.date).toLocaleDateString()}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              Ready to start your recovery journey? Contact us today to schedule your appointment.
            </p>
          </motion.div>

          <motion.div 
            className="contact-info-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="contact-item" variants={itemVariants}>
              <MapPin size={24} color="#667eea" />
              <div>
                <h4>Address</h4>
                <p>{contactInfo.address}</p>
              </div>
            </motion.div>
            
            <motion.div className="contact-item" variants={itemVariants}>
              <Phone size={24} color="#667eea" />
              <div>
                <h4>Phone</h4>
                <p>{contactInfo.phone}</p>
              </div>
            </motion.div>
            
            <motion.div className="contact-item" variants={itemVariants}>
              <Mail size={24} color="#667eea" />
              <div>
                <h4>Email</h4>
                <p>{contactInfo.email}</p>
              </div>
            </motion.div>
            
            <motion.div className="contact-item" variants={itemVariants}>
              <Clock size={24} color="#667eea" />
              <div>
                <h4>Hours</h4>
                <p>{contactInfo.hours}</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginTop: '3rem' }}
          >
            <Link to="/contact" className="cta-button">
              Book Your Appointment <Calendar size={16} style={{ marginLeft: '8px' }} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home; 