import React from 'react'
import HeaderApp from '../HeaderApp'
import NavbarApp from '../NavbarApp'
import FooterApp from '../FooterApp'
export default function FeedbackUs() {
  return (
    <>
       <HeaderApp />
       <NavbarApp />
        
        <>
  {/* feedback hero banner */}
  <section
    className="page-hero text-white py-5"
    data-aos="fade-up"
    data-aos-duration={700}
  >
    <div className="container position-relative">
      <div className="row align-items-center g-4">
        <div className="col-12 col-lg-8">
          <span className="badge page-hero-badge rounded-pill px-3 py-2 mb-3">
            <span className="bi bi-chat-square-heart-fill text-warning me-1" />{" "}
            WE VALUE YOUR OPINION
          </span>
          <h1 className="display-5 fw-bold mb-3">
            Customer Feedback &amp; Reviews
          </h1>
          <p className="lead text-white-50 mb-3">
            Tell us about your recent footwear order, delivery speed, or
            shopping experience on Flipkart App so we can serve you even better.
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
                Feedback
              </li>
            </ol>
          </nav>
        </div>
        <div className="col-12 col-lg-4 text-lg-end">
          <div className="bg-white text-dark rounded-card p-3 d-inline-block text-start shadow">
            <div className="d-flex align-items-center gap-2">
              <span className="fs-2 fw-bold text-primary">4.8</span>
              <div>
                <div className="text-warning small">
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-half" />
                </div>
                <small className="text-muted fw-bold">
                  Based on 12,480+ reviews
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  {/* create a feedback form here */}
  <section className="page-section py-5">
    <div className="container">
      <div className="row g-4 align-items-start">
        {/* Left Column: Ratings Summary & Recent Testimonials */}
        <div
          className="col-12 col-lg-5"
          data-aos="fade-up"
          data-aos-duration={700}
        >
          <div className="card border-0 shadow-sm rounded-card p-4 mb-4">
            <h4 className="fw-bold mb-3">Overall Customer Rating</h4>
            <div className="d-flex align-items-center gap-3 mb-4">
              <div className="display-4 fw-bold text-primary lh-1">4.8</div>
              <div>
                <div className="text-warning fs-5 mb-1">
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-fill" />
                  <span className="bi bi-star-half" />
                </div>
                <span className="text-muted small">
                  96% of buyers recommend Flipkart App
                </span>
              </div>
            </div>
            <div className="mb-2">
              <div className="d-flex justify-content-between small fw-bold mb-1">
                <span>5 Stars</span>
                <span>82%</span>
              </div>
              <div className="progress" style={{ height: 8 }}>
                <div
                  className="progress-bar bg-success"
                  style={{ width: "82%" }}
                />
              </div>
            </div>
            <div className="mb-2">
              <div className="d-flex justify-content-between small fw-bold mb-1">
                <span>4 Stars</span>
                <span>12%</span>
              </div>
              <div className="progress" style={{ height: 8 }}>
                <div
                  className="progress-bar bg-primary"
                  style={{ width: "12%" }}
                />
              </div>
            </div>
            <div className="mb-2">
              <div className="d-flex justify-content-between small fw-bold mb-1">
                <span>3 Stars</span>
                <span>4%</span>
              </div>
              <div className="progress" style={{ height: 8 }}>
                <div
                  className="progress-bar bg-warning"
                  style={{ width: "4%" }}
                />
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-between small fw-bold mb-1">
                <span>1 - 2 Stars</span>
                <span>2%</span>
              </div>
              <div className="progress" style={{ height: 8 }}>
                <div
                  className="progress-bar bg-danger"
                  style={{ width: "2%" }}
                />
              </div>
            </div>
          </div>
          <div
            className="testimonial-card bg-white p-4 shadow-sm mb-3"
            data-aos="fade-up"
            data-aos-delay={100}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <strong className="text-dark">
                <span className="bi bi-person-circle text-primary me-2" />
                Rohan Verma
              </strong>
              <span className="text-warning small">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
              </span>
            </div>
            <p className="small text-muted mb-1">
              "Ordered the Mens shoes during the 75% sale—super comfortable
              sole, arrived in 2 days, and great packaging!"
            </p>
            <small className="text-success fw-bold">
              <span className="bi bi-patch-check-fill me-1" />
              Verified Buyer
            </small>
          </div>
          <div
            className="testimonial-card bg-white p-4 shadow-sm"
            data-aos="fade-up"
            data-aos-delay={200}
          >
            <div className="d-flex justify-content-between align-items-center mb-2">
              <strong className="text-dark">
                <span className="bi bi-person-circle text-primary me-2" />
                Ankit Patel
              </strong>
              <span className="text-warning small">
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-fill" />
                <span className="bi bi-star-half" />
              </span>
            </div>
            <p className="small text-muted mb-1">
              "Needed a size exchange from 8 to 9 and the pickup happened the
              very next morning. Awesome service!"
            </p>
            <small className="text-success fw-bold">
              <span className="bi bi-patch-check-fill me-1" />
              Verified Buyer
            </small>
          </div>
        </div>
        {/* Right Column: Interactive Feedback Form */}
        <div
          className="col-12 col-lg-7"
          data-aos="fade-up"
          data-aos-delay={150}
        >
          <div className="card border-0 shadow-lg rounded-card p-4 p-md-5 bg-white">
            <div className="mb-4">
              <span className="badge bg-primary rounded-pill px-3 py-2 mb-2">
                FEEDBACK FORM
              </span>
              <h3 className="fw-bold mb-1">Share Your Shopping Experience</h3>
              <p className="text-muted small mb-0">
                Fill out the details below—every review helps us improve.
              </p>
            </div>
            <div
              id="feedbackSuccess"
              className="alert alert-success d-none"
              role="alert"
            >
              <span className="bi bi-check-circle-fill me-2" />
              Thank you for your feedback! Your rating has been submitted.
            </div>
            <form
              id="feedbackForm"
              onsubmit="document.getElementById('feedbackSuccess').classList.remove('d-none'); this.reset(); return false;"
            >
              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label htmlFor="fbName" className="form-label fw-bold small">
                    Full Name
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <span className="bi bi-person text-primary" />
                    </span>
                    <input
                      type="text"
                      id="fbName"
                      className="form-control"
                      placeholder="Your full name"
                      required=""
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <label htmlFor="fbEmail" className="form-label fw-bold small">
                    Email Address
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <span className="bi bi-envelope text-primary" />
                    </span>
                    <input
                      type="email"
                      id="fbEmail"
                      className="form-control"
                      placeholder="name@example.com"
                      required=""
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <label htmlFor="fbOrder" className="form-label fw-bold small">
                    Order ID (Optional)
                  </label>
                  <div className="input-group">
                    <span className="input-group-text bg-light">
                      <span className="bi bi-receipt text-primary" />
                    </span>
                    <input
                      type="text"
                      id="fbOrder"
                      className="form-control"
                      placeholder="e.g. FK-98421"
                    />
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <label htmlFor="fbTopic" className="form-label fw-bold small">
                    Feedback Category
                  </label>
                  <select id="fbTopic" className="form-select" required="">
                    <option value="" selected="" disabled="">
                      Choose category...
                    </option>
                    <option>Mens Shoes Quality</option>
                    <option>Delivery &amp; Packaging</option>
                    <option>Returns &amp; Customer Support</option>
                    <option>Website &amp; Checkout Experience</option>
                  </select>
                </div>
                {/* Star rating control */}
                <div className="col-12">
                  <label className="form-label fw-bold small d-block mb-1">
                    Rate Your Overall Experience
                  </label>
                  <div className="star-rating-group">
                    <input
                      type="radio"
                      id="star5"
                      name="rating"
                      defaultValue={5}
                      defaultChecked=""
                    />
                    <label htmlFor="star5" title="5 stars">
                      <span className="bi bi-star-fill" />
                    </label>
                    <input
                      type="radio"
                      id="star4"
                      name="rating"
                      defaultValue={4}
                    />
                    <label htmlFor="star4" title="4 stars">
                      <span className="bi bi-star-fill" />
                    </label>
                    <input
                      type="radio"
                      id="star3"
                      name="rating"
                      defaultValue={3}
                    />
                    <label htmlFor="star3" title="3 stars">
                      <span className="bi bi-star-fill" />
                    </label>
                    <input
                      type="radio"
                      id="star2"
                      name="rating"
                      defaultValue={2}
                    />
                    <label htmlFor="star2" title="2 stars">
                      <span className="bi bi-star-fill" />
                    </label>
                    <input
                      type="radio"
                      id="star1"
                      name="rating"
                      defaultValue={1}
                    />
                    <label htmlFor="star1" title="1 star">
                      <span className="bi bi-star-fill" />
                    </label>
                  </div>
                </div>
                {/* Quick highlights */}
                <div className="col-12">
                  <label className="form-label fw-bold small d-block">
                    What did you love most?
                  </label>
                  <div className="d-flex flex-wrap gap-3">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="tagDelivery"
                        defaultChecked=""
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="tagDelivery"
                      >
                        Fast Delivery
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="tagQuality"
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="tagQuality"
                      >
                        Shoe Comfort &amp; Fit
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="tagDiscount"
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="tagDiscount"
                      >
                        75% Discount Value
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="tagSupport"
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="tagSupport"
                      >
                        Helpful Support
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <label
                    htmlFor="fbMessage"
                    className="form-label fw-bold small"
                  >
                    Your Detailed Review
                  </label>
                  <textarea
                    id="fbMessage"
                    className="form-control"
                    rows={4}
                    placeholder="Write your feedback or suggestions here..."
                    required=""
                    defaultValue={""}
                  />
                </div>
                <div className="col-12 pt-2">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shop-btn"
                  >
                    Submit Feedback{" "}
                    <span className="bi bi-send-check-fill ms-1" />
                  </button>
                </div>
              </div>
            </form>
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
