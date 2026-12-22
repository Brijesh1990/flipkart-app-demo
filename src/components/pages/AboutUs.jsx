import React from 'react'
import HeaderApp from '../HeaderApp'
import NavbarApp from '../NavbarApp'
import FooterApp from '../FooterApp'
export default function AboutUs() {
  return (
  <>
    <HeaderApp />
    <NavbarApp />
    
  {/* about us hero banner */}
  <section
    className="page-hero text-white py-5"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="container position-relative">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-8">
          <span className="badge page-hero-badge rounded-pill px-3 py-2 mb-3">
            <span className="bi bi-building me-1 text-warning" /> ABOUT FLIPKART
            APP
          </span>
          <h1 className="display-5 fw-bold mb-3">
            Crafting Smarter Shopping Experiences Across India
          </h1>
          <p className="lead text-white-50 mb-3">
            From trendy men's footwear to everyday lifestyle essentials,
            Flipkart App brings verified brands, unbeatable up to 75% mega
            deals, and fast doorstep delivery right to your fingertips.
          </p>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <a
                  href="index.html"
                  className="text-warning text-decoration-none fw-bold"
                >
                  Home
                </a>
              </li>
              <li
                className="breadcrumb-item active text-white"
                aria-current="page"
              >
                About Us
              </li>
            </ol>
          </nav>
        </div>
        <div className="col-12 col-lg-4 text-lg-end">
          <a
            href="index.html#products"
            className="btn btn-warning btn-lg rounded-pill fw-bold text-dark px-4 shadow-sm"
          >
            Explore Collection <span className="bi bi-arrow-right ms-1" />
          </a>
        </div>
      </div>
    </div>
  </section>
  {/* our story section */}
  <section className="page-section py-5">
    <div className="container">
      <div className="row align-items-center g-4 g-lg-5">
        <div
          className="col-12 col-lg-6"
          data-aos="fade-up"
          data-aos-duration={700}
        >
          <span className="badge bg-primary rounded-pill px-3 py-2 mb-2">
            OUR STORY
          </span>
          <h2 className="fw-bold section-title mb-3">
            Built for Quality, Style &amp; Everyday Affordability
          </h2>
          <p className="text-muted lh-lg mb-3">
            Flipkart App started with a clear vision: make high-fashion men's
            footwear and lifestyle goods accessible to shoppers in every city
            and town without compromising on comfort or authenticity.
          </p>
          <p className="text-muted lh-lg mb-4">
            By partnering directly with trusted manufacturers and footwear
            designers, we eliminate middlemen and pass massive savings—up to 75%
            off retail prices—directly to our customers, backed by transparent
            policies and responsive customer care.
          </p>
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center gap-2">
                <span className="bi bi-patch-check-fill text-success fs-5" />
                <span className="fw-bold text-dark">100% Genuine Products</span>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center gap-2">
                <span className="bi bi-truck text-primary fs-5" />
                <span className="fw-bold text-dark">
                  Pan-India Fast Shipping
                </span>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center gap-2">
                <span className="bi bi-arrow-repeat text-warning fs-5" />
                <span className="fw-bold text-dark">7-Day Easy Exchanges</span>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="d-flex align-items-center gap-2">
                <span className="bi bi-shield-lock-fill text-danger fs-5" />
                <span className="fw-bold text-dark">
                  Safe &amp; Encrypted Pay
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="col-12 col-lg-6"
          data-aos="zoom-in"
          data-aos-duration={800}
        >
          <div className="position-relative bg-white p-3 rounded-card shadow">
            <img
              src="images/3.webp"
              alt="Flipkart App Lifestyle Showcase"
              className="about-showcase-img"
            />
            <div className="bg-primary text-white rounded-3 p-3 mt-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
              <div>
                <div className="fw-bold fs-5">Bengaluru Flagship Hub</div>
                <small className="text-white-50">
                  Serving 19,000+ Pin Codes Across India
                </small>
              </div>
              <span className="badge bg-warning text-dark rounded-pill px-3 py-2 fw-bold">
                Since 2020
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* key metrics / stats */}
  <section className="page-section pb-5">
    <div className="container">
      <div className="row g-3 g-md-4">
        <div className="col-6 col-lg-3" data-aos="zoom-in" data-aos-delay={100}>
          <div className="stat-card bg-white p-4 text-center shadow-sm h-100">
            <div className="icon-circle mx-auto mb-3">
              <span className="bi bi-people-fill" />
            </div>
            <h3 className="fw-bold text-primary mb-1">50K+</h3>
            <p className="text-muted small mb-0">Happy Shoppers</p>
          </div>
        </div>
        <div className="col-6 col-lg-3" data-aos="zoom-in" data-aos-delay={200}>
          <div className="stat-card bg-white p-4 text-center shadow-sm h-100">
            <div className="icon-circle mx-auto mb-3">
              <span className="bi bi-bag-check-fill" />
            </div>
            <h3 className="fw-bold text-primary mb-1">500+</h3>
            <p className="text-muted small mb-0">Footwear Designs</p>
          </div>
        </div>
        <div className="col-6 col-lg-3" data-aos="zoom-in" data-aos-delay={300}>
          <div className="stat-card bg-white p-4 text-center shadow-sm h-100">
            <div className="icon-circle mx-auto mb-3">
              <span className="bi bi-percent" />
            </div>
            <h3 className="fw-bold text-primary mb-1">75%</h3>
            <p className="text-muted small mb-0">Mega Sale Savings</p>
          </div>
        </div>
        <div className="col-6 col-lg-3" data-aos="zoom-in" data-aos-delay={400}>
          <div className="stat-card bg-white p-4 text-center shadow-sm h-100">
            <div className="icon-circle mx-auto mb-3">
              <span className="bi bi-headset" />
            </div>
            <h3 className="fw-bold text-primary mb-1">24/7</h3>
            <p className="text-muted small mb-0">Dedicated Support</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* mission, vision & quality promise */}
  <section className="page-section py-5 bg-white border-top border-bottom">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <h2 className="fw-bold section-title">Our Core Pillars</h2>
        <hr className="mx-auto section-divider" />
      </div>
      <div className="row g-4">
        <div
          className="col-12 col-md-4"
          data-aos="fade-up"
          data-aos-delay={100}
        >
          <div className="feature-card bg-light p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-bullseye" />
            </div>
            <h4 className="fw-bold mb-2">Our Mission</h4>
            <p className="text-muted mb-0">
              To empower every customer with stylish, durable footwear and
              honest pricing backed by fast, transparent delivery across India.
            </p>
          </div>
        </div>
        <div
          className="col-12 col-md-4"
          data-aos="fade-up"
          data-aos-delay={200}
        >
          <div className="feature-card bg-light p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-eye-fill" />
            </div>
            <h4 className="fw-bold mb-2">Our Vision</h4>
            <p className="text-muted mb-0">
              To become the most loved online shopping destination known for
              reliability, seamless returns, and unbeatable value deals.
            </p>
          </div>
        </div>
        <div
          className="col-12 col-md-4"
          data-aos="fade-up"
          data-aos-delay={300}
        >
          <div className="feature-card bg-light p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-gem" />
            </div>
            <h4 className="fw-bold mb-2">Quality Promise</h4>
            <p className="text-muted mb-0">
              Every product passes a 5-step comfort, stitching, and packaging
              inspection before leaving our Bengaluru fulfillment center.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* create a about us form here (contact & inquiry form) */}
  <section className="page-section py-5">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10" data-aos="fade-up">
          <div className="card border-0 shadow-lg rounded-card overflow-hidden">
            <div className="row g-0">
              <div className="col-12 col-md-5 auth-brand-panel text-white p-4 p-lg-5 d-flex flex-column justify-content-between">
                <div>
                  <span className="badge bg-warning text-dark fw-bold rounded-pill px-3 py-1 mb-3">
                    CONNECT WITH US
                  </span>
                  <h3 className="fw-bold mb-3">
                    Have a Question for Our Team?
                  </h3>
                  <p className="small text-white-50 mb-4">
                    Reach out for brand partnerships, bulk orders, or store
                    information. We reply within 24 hours.
                  </p>
                </div>
                <ul className="list-unstyled small mb-0">
                  <li className="mb-2">
                    <span className="bi bi-geo-alt-fill text-warning me-2" />
                    Outer Ring Road, Bengaluru 560103
                  </li>
                  <li className="mb-2">
                    <span className="bi bi-telephone-fill text-warning me-2" />
                    +91 98765 43210
                  </li>
                  <li>
                    <span className="bi bi-envelope-fill text-warning me-2" />
                    support@flipkartapp.com
                  </li>
                </ul>
              </div>
              <div className="col-12 col-md-7 bg-white p-4 p-lg-5">
                <h4 className="fw-bold mb-3">Send Us an Inquiry</h4>
                <div
                  id="aboutAlert"
                  className="alert alert-success d-none"
                  role="alert"
                >
                  <span className="bi bi-check-circle-fill me-2" />
                  Thank you! Our Flipkart App team has received your inquiry.
                </div>
                <form
                  id="aboutForm"
                  onsubmit="document.getElementById('aboutAlert').classList.remove('d-none'); this.reset(); return false;"
                >
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <label className="form-label fw-bold small">
                        Your Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter full name"
                        required=""
                      />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label className="form-label fw-bold small">
                        Email Address
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="name@example.com"
                        required=""
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold small">
                        Subject
                      </label>
                      <select className="form-select">
                        <option selected="">General Store Inquiry</option>
                        <option>Bulk / Corporate Shoe Order</option>
                        <option>Seller &amp; Brand Partnership</option>
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-bold small">
                        Message
                      </label>
                      <textarea
                        className="form-control"
                        rows={3}
                        placeholder="Write your message here..."
                        required=""
                        defaultValue={""}
                      />
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        className="btn btn-primary rounded-pill px-4 py-2 fw-bold shop-btn"
                      >
                        Send Message <span className="bi bi-send ms-1" />
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
 <FooterApp />
  </>
  )
}
