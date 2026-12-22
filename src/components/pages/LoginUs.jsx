import React from 'react'
import HeaderApp from '../HeaderApp'
import NavbarApp from '../NavbarApp'
import FooterApp from '../FooterApp'
export default function LoginUs() {
return (
<>
<HeaderApp />
<NavbarApp />
{/* create a register form here */}

<>
  {/* create a login form here */}
  <section className="page-section py-5">
    <div className="container py-md-3">
      <div className="row justify-content-center">
        <div
          className="col-12 col-lg-10 col-xl-9"
          data-aos="zoom-in"
          data-aos-duration={700}
        >
          <div className="card auth-card shadow-lg overflow-hidden">
            <div className="row g-0">
              {/* Left Brand Panel */}
              <div className="col-12 col-md-5 auth-brand-panel text-white p-4 p-lg-5 d-flex flex-column justify-content-between">
                <div>
                  <span className="badge bg-warning text-dark fw-bold rounded-pill px-3 py-1 mb-3">
                    <span className="bi bi-box-arrow-in-right me-1" /> MEMBER
                    LOGIN
                  </span>
                  <h2 className="fw-bold mb-3">
                    Welcome Back to Flipkart App!
                  </h2>
                  <p className="small text-white-50 lh-lg mb-4">
                    Get access to your Orders, Wishlist, Cart, and personalized
                    75% Flash Sale recommendations.
                  </p>
                  <ul className="list-unstyled small mb-4">
                    <li className="mb-2">
                      <span className="bi bi-check-circle-fill text-warning me-2" />
                      Track live order shipments
                    </li>
                    <li className="mb-2">
                      <span className="bi bi-check-circle-fill text-warning me-2" />
                      Saved delivery addresses
                    </li>
                    <li>
                      <span className="bi bi-check-circle-fill text-warning me-2" />
                      Instant checkout &amp; Plus rewards
                    </li>
                  </ul>
                </div>
                <div className="text-center pt-3">
                  <img
                    src="images/2.webp"
                    alt="Flipkart App Banner"
                    className="img-fluid rounded-3 shadow-sm"
                    style={{ maxHeight: 110, objectFit: "cover" }}
                  />
                </div>
              </div>
              {/* Right Login Form Panel */}
              <div className="col-12 col-md-7 bg-white p-4 p-lg-5">
                <div className="mb-4">
                  <h3 className="fw-bold mb-1">Sign In!</h3>
                  <p className="text-muted small mb-0">
                    Enter your email or mobile number and password to continue.
                  </p>
                </div>
                <div
                  id="loginAlert"
                  className="alert alert-success d-none"
                  role="alert"
                >
                  <span className="bi bi-check-circle-fill me-2" />
                  Signed in successfully! Welcome back to Flipkart App.
                </div>
                <form
                  id="loginForm"
                  onsubmit="document.getElementById('loginAlert').classList.remove('d-none'); return false;"
                >
                  <div className="mb-3">
                    <label
                      htmlFor="loginEmail"
                      className="form-label fw-bold small"
                    >
                      Email or Mobile Number
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <span className="bi bi-envelope text-primary" />
                      </span>
                      <input
                        type="text"
                        id="loginEmail"
                        className="form-control"
                        placeholder="name@example.com or +91 98765 43210"
                        required=""
                      />
                    </div>
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="loginPassword"
                      className="form-label fw-bold small"
                    >
                      Password
                    </label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <span className="bi bi-lock text-primary" />
                      </span>
                      <input
                        type="password"
                        id="loginPassword"
                        className="form-control"
                        placeholder="Enter your password"
                        required=""
                      />
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        aria-label="Toggle password visibility"
                        onclick="var p=document.getElementById('loginPassword'); p.type=p.type==='password'?'text':'password';"
                      >
                        <span className="bi bi-eye" />
                      </button>
                    </div>
                  </div>
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="rememberMe"
                        defaultChecked=""
                      />
                      <label
                        className="form-check-label small"
                        htmlFor="rememberMe"
                      >
                        Remember me
                      </label>
                    </div>
                    <a
                      href="feedback.html"
                      className="small text-primary text-decoration-none fw-bold"
                    >
                      Forgot Password?
                    </a>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shop-btn mb-3"
                  >
                    Sign In <span className="bi bi-arrow-right-circle ms-1" />
                  </button>
                </form>
                <div className="auth-divider-text my-3">
                  <span>OR CONTINUE WITH</span>
                </div>
                <div className="row g-2 mb-4">
                  <div className="col-6">
                    <button
                      type="button"
                      className="btn btn-outline-dark btn-sm w-100 rounded-pill py-2 fw-bold"
                    >
                      <span className="bi bi-google text-danger me-1" /> Google
                    </button>
                  </div>
                  <div className="col-6">
                    <button
                      type="button"
                      className="btn btn-outline-primary btn-sm w-100 rounded-pill py-2 fw-bold"
                    >
                      <span className="bi bi-phone me-1" /> Request OTP
                    </button>
                  </div>
                </div>
                <p className="text-center small text-muted mb-0">
                  New to Flipkart App?{" "}
                  <a
                    href="register.html"
                    className="text-primary fw-bold text-decoration-none"
                  >
                    Create an account (SingUp !)
                  </a>
                </p>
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
