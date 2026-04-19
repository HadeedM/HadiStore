import React, { useEffect, useState } from 'react'
import './Home.css'

const heroSlides = [
  {
    badge: 'Limited Time',
    title: 'Fresh arrivals for your electric lifestyle',
    subtitle: 'Shop trending gadgets with fast delivery and unbeatable launch offers.',
    image: 'https://plus.unsplash.com/premium_photo-1684785617105-2ebfbd278671?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    badge: 'Hot Deal',
    title: 'Power up your home with smart accessories',
    subtitle: 'Discover smart speakers, home lighting, and wireless charging essentials.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&h=750&q=80',
  },
  {
    badge: 'New Drop',
    title: 'Red-hot offers on gaming gear',
    subtitle: 'Gear up with headsets, controllers, and keyboards built for victory.',
    image: 'https://images.unsplash.com/photo-1674027392887-751d6396b710?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
]

const specialDeals = [
  {
    title: 'Save up to 40%',
    description: 'Smartphones and tablets with blazing discounts.',
    price: '$299',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Buy 1 Get 1',
    description: 'Fashionable accessories for your everyday carry.',
    price: '$19',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    title: 'Free shipping',
    description: 'On orders above $75 for a limited time.',
    price: 'Today only',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80',
  },
]

const products = [
  {
    name: 'Pulse Pro Headphones',
    description: 'Immersive sound with long-lasting comfort.',
    image: 'https://images.unsplash.com/photo-1674027392857-9aed6e8ecab9?q=80&w=1032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Flame Smartwatch',
    description: 'Track your health with bold style.',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Nova Speaker',
    description: 'Crisp audio for every party and playlist.',
    image: 'https://images.unsplash.com/photo-1665049810294-4809a26608cd?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    name: 'Vertex Backpack',
    description: 'Roomy, rugged, and ready for every commute.',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
  },
]

const stats = [
  { value: '4.9/5', label: 'Customer Rating' },
  { value: '24h', label: 'Support Response' },
  { value: '99%', label: 'Satisfaction Rate' },
  { value: '1M+', label: 'Items Sold' },
]

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <p>Elevate every checkout</p>
            <h1>{heroSlides[currentSlide].title}</h1>
            <span>{heroSlides[currentSlide].subtitle}</span>
            <div className="hero-buttons">
              <button type="button" className="btn btn-primary">
                Shop Bestsellers
              </button>
              <button type="button" className="btn btn-secondary">
                Explore Deals
              </button>
            </div>
          </div>

          <div className="hero-slider">
            <img
              className="slide-image"
              src={heroSlides[currentSlide].image}
              alt={heroSlides[currentSlide].title}
            />
            <div className="slide-meta">
              <span className="slide-badge">{heroSlides[currentSlide].badge}</span>
              <h2 className="slide-title">{heroSlides[currentSlide].title}</h2>
              <p className="slide-copy">{heroSlides[currentSlide].subtitle}</p>
            </div>
            <button type="button" className="slider-arrow slider-arrow--prev" onClick={handlePrevSlide} aria-label="Previous slide">
              ‹
            </button>
            <button type="button" className="slider-arrow slider-arrow--next" onClick={handleNextSlide} aria-label="Next slide">
              ›
            </button>
            <div className="slider-controls">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span>Hot Picks</span>
          <h2>Deals You Can’t Miss</h2>
        </div>
        <div className="deals-grid">
          {specialDeals.map((deal) => (
            <article key={deal.title} className="deal-card">
              <img src={deal.image} alt={deal.title} />
              <h3>{deal.title}</h3>
              <p>{deal.description}</p>
              <p className="deal-price">{deal.price}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span>Featured</span>
          <h2>Popular Store Cards</h2>
        </div>
        <div className="cards-grid">
          {products.map((product) => (
            <article key={product.name} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <button type="button">Add to cart</button>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <span>Feedback</span>
          <h2>Contact & Tell Us What You Think</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-panel">
            <h3>Get in touch</h3>
            <p>
              Questions? Need help with an order? Our support team is ready to assist you with fast,
              friendly service.
            </p>
            <div className="stat-card">
              <strong>support@hadistore.com</strong>
              <span>Email support</span>
            </div>
            <div className="stat-card">
              <strong>+92 324 0503144</strong>
              <span>Phone support</span>
            </div>
          </div>

          <div className="feedback-panel">
            <h3>Send feedback</h3>
            <form className="feedback-form">
              <label>
                Your name
                <input type="text" placeholder="Malik Hadeed" />
              </label>
              <label>
                Email address
                <input type="email" placeholder="malik@example.com" />
              </label>
              <label>
                Message
                <textarea placeholder="Tell us what you loved or what we can improve" />
              </label>
              <button type="submit">Send feedback</button>
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="stat-card">
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Home