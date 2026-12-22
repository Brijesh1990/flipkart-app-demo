import React from 'react'
import HeaderApp from '../HeaderApp'
import NavbarApp from '../NavbarApp'
import FooterApp from '../FooterApp'
export default function ServicesApp() {
return (
<>
<HeaderApp />
<NavbarApp />
<>
  {/* services hero banner */}
  <section
    className="page-hero text-white py-5"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="container position-relative">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-8">
          <span className="badge page-hero-badge rounded-pill px-3 py-2 mb-3">
            <span className="bi bi-stars text-warning me-1" /> CUSTOMER FIRST
            SERVICES
          </span>
          <h1 className="display-5 fw-bold mb-3">
            Services Designed for Seamless Shopping
          </h1>
          <p className="lead text-white-50 mb-3">
            Every order on Flipkart App is backed by ultra-fast delivery,
            instant size replacements, flexible payment options, and
            round-the-clock support.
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
                Services
              </li>
            </ol>
          </nav>
        </div>
        <div className="col-12 col-lg-4 text-lg-end">
          <a
            href="feedback.html"
            className="btn btn-warning btn-lg rounded-pill fw-bold text-dark px-4 shadow-sm"
          >
            Share Feedback <span className="bi bi-chat-heart ms-1" />
          </a>
        </div>
      </div>
    </div>
  </section>
  {/* core services grid */}
  <section className="page-section py-5">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <span className="badge bg-primary rounded-pill px-3 py-2 mb-2">
          WHAT WE OFFER
        </span>
        <h2 className="fw-bold section-title">Our Core Shopping Services</h2>
        <hr className="mx-auto section-divider" />
      </div>
      <div className="row g-4">
        <div
          className="col-12 col-md-6 col-lg-4"
          data-aos="zoom-in"
          data-aos-delay={100}
        >
          <div className="feature-card bg-white p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-truck" />
            </div>
            <h4 className="fw-bold mb-2">Express Pan-India Delivery</h4>
            <p className="text-muted mb-3">
              Enjoy priority doorstep dispatch with free shipping on orders
              above Rs. 999 and real-time SMS &amp; email tracking updates.
            </p>
            <span className="badge bg-light text-primary border">
              2 - 4 Business Days
            </span>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-4"
          data-aos="zoom-in"
          data-aos-delay={200}
        >
          <div className="feature-card bg-white p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-arrow-repeat" />
            </div>
            <h4 className="fw-bold mb-2">7-Day Easy Returns &amp; Exchange</h4>
            <p className="text-muted mb-3">
              Wrong shoe size or changed your mind? Schedule a zero-hassle
              doorstep pickup and receive an instant replacement or refund.
            </p>
            <span className="badge bg-light text-primary border">
              Free Size Swap
            </span>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-4"
          data-aos="zoom-in"
          data-aos-delay={300}
        >
          <div className="feature-card bg-white p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-shield-check" />
            </div>
            <h4 className="fw-bold mb-2">100% Authentic Warranty</h4>
            <p className="text-muted mb-3">
              All men's shoes, sneakers, and accessories are sourced directly
              from authorized brands with full manufacturer warranty coverage.
            </p>
            <span className="badge bg-light text-primary border">
              Verified Quality
            </span>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-4"
          data-aos="zoom-in"
          data-aos-delay={100}
        >
          <div className="feature-card bg-white p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-credit-card-2-front-fill" />
            </div>
            <h4 className="fw-bold mb-2">Secure Payments &amp; EMI</h4>
            <p className="text-muted mb-3">
              Pay securely using UPI, Debit/Credit Cards, NetBanking, No-Cost
              EMI plans, or Cash on Delivery (COD) at your doorstep.
            </p>
            <span className="badge bg-light text-primary border">
              256-Bit SSL Safe
            </span>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-4"
          data-aos="zoom-in"
          data-aos-delay={200}
        >
          <div className="feature-card bg-white p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-headset" />
            </div>
            <h4 className="fw-bold mb-2">24/7 Priority Helpdesk</h4>
            <p className="text-muted mb-3">
              Reach our friendly support team anytime via phone or email for
              quick guidance on sizing, orders, and refund statuses.
            </p>
            <span className="badge bg-light text-primary border">
              +91 98765 43210
            </span>
          </div>
        </div>
        <div
          className="col-12 col-md-6 col-lg-4"
          data-aos="zoom-in"
          data-aos-delay={300}
        >
          <div className="feature-card bg-white p-4 h-100 shadow-sm">
            <div className="icon-circle mb-3">
              <span className="bi bi-gift-fill" />
            </div>
            <h4 className="fw-bold mb-2">Gift Packing &amp; Bulk Deals</h4>
            <p className="text-muted mb-3">
              Sending footwear as a gift or ordering for an event? Get festive
              gift wrapping and exclusive bulk purchase discounts.
            </p>
            <span className="badge bg-light text-primary border">
              Up to 75% Off
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* how ordering works */}
  <section className="page-section py-5 bg-white border-top border-bottom">
    <div className="container">
      <div className="text-center mb-5" data-aos="fade-up">
        <h2 className="fw-bold section-title">How Our Order Process Works</h2>
        <hr className="mx-auto section-divider" />
      </div>
      <div className="row g-4 text-center">
        <div
          className="col-12 col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={100}
        >
          <div className="p-3 h-100">
            <div className="step-badge mx-auto mb-3">1</div>
            <h5 className="fw-bold">Choose Your Style</h5>
            <p className="text-muted small mb-0">
              Browse our curated men's footwear collection with up to 75%
              discounts.
            </p>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={200}
        >
          <div className="p-3 h-100">
            <div className="step-badge mx-auto mb-3">2</div>
            <h5 className="fw-bold">Quick Checkout</h5>
            <p className="text-muted small mb-0">
              Select your size, enter delivery address, and choose UPI, Card, or
              COD.
            </p>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={300}
        >
          <div className="p-3 h-100">
            <div className="step-badge mx-auto mb-3">3</div>
            <h5 className="fw-bold">Quality Inspection</h5>
            <p className="text-muted small mb-0">
              Our warehouse team verifies stitching, finish, and packaging
              before dispatch.
            </p>
          </div>
        </div>
        <div
          className="col-12 col-sm-6 col-lg-3"
          data-aos="fade-up"
          data-aos-delay={400}
        >
          <div className="p-3 h-100">
            <div className="step-badge mx-auto mb-3">4</div>
            <h5 className="fw-bold">Express Delivery</h5>
            <p className="text-muted small mb-0">
              Track your package live until it arrives safely right at your
              doorstep.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* FAQ accordion section */}
  <section className="page-section py-5">
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-9" data-aos="fade-up">
          <div className="text-center mb-4">
            <h2 className="fw-bold section-title">
              Frequently Asked Questions
            </h2>
            <hr className="mx-auto section-divider" />
          </div>
          <div
            className="accordion shadow-sm rounded-card overflow-hidden"
            id="servicesFaq"
          >
            <div className="accordion-item">
              <h2 className="accordion-header" id="faqOne">
                <button
                  className="accordion-button fw-bold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  How fast is Flipkart App delivery and is it free?
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse show"
                aria-labelledby="faqOne"
                data-bs-parent="#servicesFaq"
              >
                <div className="accordion-body text-muted">
                  Orders are dispatched within 24 hours and delivered across
                  metro cities in 2-4 business days. Delivery is completely free
                  on all orders above Rs. 999.
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="faqTwo">
                <button
                  className="accordion-button collapsed fw-bold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  Can I exchange shoes if the size doesn't fit?
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="faqTwo"
                data-bs-parent="#servicesFaq"
              >
                <div className="accordion-body text-muted">
                  Yes! Every footwear order includes a 7-day easy size exchange
                  and return policy with free doorstep pickup.
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="faqThree">
                <button
                  className="accordion-button collapsed fw-bold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  Is Cash on Delivery (COD) available on sale items?
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="faqThree"
                data-bs-parent="#servicesFaq"
              >
                <div className="accordion-body text-muted">
                  Yes, Cash on Delivery (COD) as well as UPI, Debit/Credit
                  cards, and NetBanking are available even during our 75% mega
                  discount offers.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</>



<FooterApp />   
</>
)
}
