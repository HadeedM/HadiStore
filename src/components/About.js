import React from 'react'
import './About.css'

const About = () => {
  const values = [
    {
      title: 'Fast Delivery',
      description: 'Get your products delivered quickly and reliably to your doorstep.',
    },
    {
      title: 'Premium Quality',
      description: 'We source only the best products from trusted brands and suppliers.',
    },
    {
      title: 'Secure Shopping',
      description: 'Your data and transactions are protected with industry-leading security.',
    },
    {
      title: 'Customer First',
      description: '24/7 support team ready to help with any questions or concerns.',
    },
  ]

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '10K+', label: 'Products Available' },
    { number: '99%', label: 'Satisfaction Rate' },
    { number: '24h', label: 'Support Response' },
  ]

  const testimonials = [
    {
      name: 'Ahmed Hassan',
      role: 'Tech Enthusiast',
      text: 'HadiStore has the best selection of gadgets and the delivery is incredibly fast!',
      rating: 5,
    },
    {
      name: 'Fatima Khan',
      role: 'Business Owner',
      text: 'Excellent customer service and genuine products. Highly recommended!',
      rating: 5,
    },
    {
      name: 'Muhammad Ali',
      role: 'Student',
      text: 'Great prices and quality products. Will definitely shop again.',
      rating: 4,
    },
  ]

  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>About HadiStore</h1>
          <p>Your trusted destination for premium electronics and gadgets</p>
        </div>
      </section>

      <section className="about-section">
        <div className="about-container">
          <div className="about-content">
            <h2>Our Story</h2>
            <p>
              Founded in 2020, HadiStore emerged from a simple vision: to make quality electronics accessible to everyone. Starting from a small operation, we have grown into a leading e-commerce platform serving thousands of happy customers across the region.
            </p>
            <p>
              Today, we pride ourselves on offering a carefully curated selection of the latest gadgets, competitive prices, and exceptional customer service that keeps our customers coming back.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="about-container">
          <h2>Why Choose HadiStore?</h2>
          <div className="values-grid">
            {values.map((value, idx) => (
              <div key={idx} className="value-card">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stats-banner">
        <div className="about-container">
          <div className="stats-grid">
            {stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mission-section">
        <div className="about-container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>
              To revolutionize the way people shop for electronics by providing a seamless, secure, and enjoyable online shopping experience with authentic products, competitive pricing, and unparalleled customer support.
            </p>
            <div className="mission-points">
              <div className="mission-point">
                <span className="check-icon">✓</span>
                <p>Source products directly from authorized distributors</p>
              </div>
              <div className="mission-point">
                <span className="check-icon">✓</span>
                <p>Ensure fast and reliable delivery nationwide</p>
              </div>
              <div className="mission-point">
                <span className="check-icon">✓</span>
                <p>Maintain transparent pricing and policies</p>
              </div>
              <div className="mission-point">
                <span className="check-icon">✓</span>
                <p>Provide exceptional customer support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="about-container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="testimonial-rating">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="about-container cta-content">
          <h2>Ready to Shop?</h2>
          <p>Explore our wide range of products and experience world-class service</p>
          <button className="cta-button">Start Shopping</button>
        </div>
      </section>
    </main>
  )
}

export default About