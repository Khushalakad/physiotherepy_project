const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Sample data
const services = [
  {
    id: 1,
    name: "Manual Therapy",
    description: "Hands-on techniques to mobilize joints and soft tissues, reducing muscle tension and relieving pain.",
    icon: "🩺",
    duration: "30-45 minutes"
  },
  {
    id: 2,
    name: "Dry Needling",
    description: "Modern pain relief technique using thin, sterile needles to release muscle tension and improve range of motion.",
    icon: "💉",
    duration: "30-45 minutes"
  },
  {
    id: 3,
    name: "Electrotherapy",
    description: "Uses mild electrical impulses to stimulate nerves and muscles, effective for chronic pain and inflammation.",
    icon: "⚡",
    duration: "20-30 minutes"
  },
  {
    id: 4,
    name: "Sports Injury Rehabilitation",
    description: "Specialized rehab programs for athletes recovering from injuries, focusing on strength and performance restoration.",
    icon: "🏃‍♂️",
    duration: "45-60 minutes"
  },
  {
    id: 5,
    name: "Post-Surgical Physiotherapy",
    description: "Helps patients regain movement and strength after surgeries with personalized care plans.",
    icon: "🩹",
    duration: "45-60 minutes"
  },
  {
    id: 6,
    name: "Pediatric Physiotherapy",
    description: "Tailored physiotherapy for children with developmental delays and congenital conditions.",
    icon: "👶",
    duration: "30-45 minutes"
  },
  {
    id: 7,
    name: "Posture Correction",
    description: "Assessment and correction of body alignment using exercises and ergonomic advice.",
    icon: "🧍‍♀️",
    duration: "30-45 minutes"
  }
];

const therapists = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    qualification: "MPT – Orthopaedics",
    experience: "7+ years",
    specialization: "Orthopedic physiotherapy, spine care, manual therapy",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Dr. Arjun Mehta",
    qualification: "BPT",
    experience: "5+ years",
    specialization: "Sports rehabilitation, dry needling therapy",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face"
  }
];

const testimonials = [
  {
    id: 1,
    name: "Anjali Verma",
    text: "I had terrible back pain from sitting long hours. After just a few sessions, I noticed a big difference. The therapists are kind, knowledgeable, and very professional!",
    rating: 5
  },
  {
    id: 2,
    name: "Rohit Gupta",
    text: "As a footballer, injuries are part of the game. But Dr. Arjun helped me recover quickly and get back on the field. The clinic is well-equipped and very clean.",
    rating: 5
  },
  {
    id: 3,
    name: "Meera Patel",
    text: "The pediatric physiotherapy for my daughter has been amazing. She's made incredible progress and the therapists are so patient and caring.",
    rating: 5
  }
];

const blogPosts = [
  {
    id: 1,
    title: "5 Exercises to Relieve Lower Back Pain",
    excerpt: "Learn simple and effective home stretches for lower back tension, with step-by-step visuals.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop",
    date: "2024-01-15"
  },
  {
    id: 2,
    title: "Why Posture Matters More Than You Think",
    excerpt: "Posture affects breathing, energy, and long-term spinal health. Learn how to improve yours.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop",
    date: "2024-01-10"
  },
  {
    id: 3,
    title: "Understanding Sports Injuries: Prevention and Recovery",
    excerpt: "A comprehensive guide to common sports injuries and how physiotherapy can help in recovery.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&h=400&fit=crop",
    date: "2024-01-05"
  }
];

// Routes
app.get('/api/services', (req, res) => {
  res.json(services);
});

app.get('/api/therapists', (req, res) => {
  res.json(therapists);
});

app.get('/api/testimonials', (req, res) => {
  res.json(testimonials);
});

app.get('/api/blog', (req, res) => {
  res.json(blogPosts);
});

app.get('/api/contact', (req, res) => {
  res.json({
    clinic: "Revive Physiotherapy & Wellness",
    address: "1234 Health Street, New Delhi, India",
    phone: "+91-9876543210",
    email: "contact@revivephysio.com",
    hours: "Monday to Saturday, 9:00 AM to 8:00 PM"
  });
});

// Appointment booking endpoint (demo)
app.post('/api/appointments', (req, res) => {
  const { name, email, phone, date, time, service, notes } = req.body;
  
  // In a real app, this would save to a database
  console.log('New appointment:', { name, email, phone, date, time, service, notes });
  
  res.json({
    success: true,
    message: 'Appointment booked successfully! We will confirm via email.',
    appointmentId: Date.now()
  });
});

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 