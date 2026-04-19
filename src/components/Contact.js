import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero-inner">
          <div className="contact-hero-copy">
            <p>Contact HadiStore</p>
            <h1>We’re here to help with every order.</h1>
            <span>
              Need assistance with a purchase, return, product question, or account support? Reach out and our team will respond quickly.
            </span>
            <div className="contact-hero-buttons">
              <button type="button" className="btn btn-primary">
                Chat with support
              </button>
              <button type="button" className="btn btn-secondary">
                View FAQs
              </button>
            </div>
          </div>
          <div className="contact-hero-panel">
            <div className="contact-summary-card">
              <strong>support@hadistore.com</strong>
              <span>Email support</span>
            </div>
            <div className="contact-summary-card">
              <strong>+92 324 0503144</strong>
              <span>Phone support</span>
            </div>
            <div className="contact-summary-card">
              <strong>Live chat</strong>
              <span>Mon - Fri, 9am - 9pm</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-content-section">
        <div className="contact-container">
          <div className="contact-info">
            <div className="contact-card">
              <h2>Contact information</h2>
              <p>
                Send us a message using the form, or reach us directly through email, phone, or live chat. We’re dedicated to making your shopping experience seamless.
              </p>
              <div className="contact-details">
                <div className="contact-detail">
                  <strong>Email</strong>
                  <span>support@hadistore.com</span>
                </div>
                <div className="contact-detail">
                  <strong>Phone</strong>
                  <span>+92 324 0503144</span>
                </div>
                <div className="contact-detail">
                  <strong>Address</strong>
                  <span>Lahore, Pakistan</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <div className="contact-card contact-form-card">
              <h2>Send us a message</h2>
              <form className="contact-form">
                <label>
                  Your name
                  <input type="text" placeholder="Your full name" />
                </label>
                <label>
                  Email address
                  <input type="email" placeholder="you@example.com" />
                </label>
                <label>
                  Order number
                  <input type="text" placeholder="Optional order ID" />
                </label>
                <label>
                  Message
                  <textarea placeholder="What can we help you with?" />
                </label>
                <button type="submit">Send message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact