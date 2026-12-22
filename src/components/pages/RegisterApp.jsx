import React from 'react'
import HeaderApp from '../HeaderApp'
import NavbarApp from '../NavbarApp'
import FooterApp from '../FooterApp'
export default function RegisterUs() {
  return (
    <>
       <HeaderApp />
       <NavbarApp />
       <>
  {/* create a register form here */}
  <section className="page-section py-5">
    <div className="container py-md-2">
      <div className="row justify-content-center">
        <div
          className="col-12 col-xl-11"
          data-aos="zoom-in"
          data-aos-duration={700}
        >
          <div className="card auth-card shadow-lg overflow-hidden">
            <div className="row g-0">
              {/* Left Brand Panel */}
              <div className="col-12 col-lg-4 auth-brand-panel text-white p-4 p-lg-5 d-flex flex-column justify-content-between">
                <div>
                  <span className="badge bg-warning text-dark fw-bold rounded-pill px-3 py-1 mb-3">
                    <span className="bi bi-person-plus-fill me-1" /> NEW MEMBER
                  </span>
                  <h2 className="fw-bold mb-3">Looks like you're new here!</h2>
                  <p className="small text-white-50 lh-lg mb-4">
                    Sign up with your details to unlock exclusive 75% Flash Sale
                    footwear deals, express shipping, and wishlists.
                  </p>
                  <ul className="list-unstyled small mb-4">
                    <li className="mb-2">
                      <span className="bi bi-gift-fill text-warning me-2" />
                      Rs. 500 Welcome Voucher on first order
                    </li>
                    <li className="mb-2">
                      <span className="bi bi-lightning-fill text-warning me-2" />
                      Early access to Mega Brand Sales
                    </li>
                    <li className="mb-2">
                      <span className="bi bi-arrow-repeat text-warning me-2" />
                      Free 7-day shoe size exchanges
                    </li>
                    <li>
                      <span className="bi bi-shield-lock-fill text-warning me-2" />
                      100% Privacy &amp; Data Security
                    </li>
                  </ul>
                </div>
                <div className="pt-2 border-top border-light">
                  <small className="text-white-50">
                    Already registered?{" "}
                    <a
                      href="login.html"
                      className="text-warning fw-bold text-decoration-none"
                    >
                      Sign In here
                    </a>
                  </small>
                </div>
              </div>
              {/* Right Registration Form Panel */}
              <div className="col-12 col-lg-8 bg-white p-4 p-lg-5">
                <div className="mb-4">
                  <h3 className="fw-bold mb-1">Create Account (SingUp !)</h3>
                  <p className="text-muted small mb-0">
                    Fill in your details below to register on Flipkart App.
                  </p>
                </div>
                <div
                  id="registerAlert"
                  className="alert alert-success d-none"
                  role="alert"
                >
                  <span className="bi bi-check-circle-fill me-2" />
                  Account created successfully! You can now{" "}
                  <a href="login.html" className="alert-link">
                    Sign In
                  </a>
                  .
                </div>
                <div
                  id="registerError"
                  className="alert alert-danger d-none"
                  role="alert"
                >
                  <span className="bi bi-exclamation-triangle-fill me-2" />
                  Passwords do not match. Please check and try again.
                </div>
                <form
                  id="registerForm"
                  onsubmit="var p1=document.getElementById('regPass').value, p2=document.getElementById('regConfirm').value; if(p1!==p2){document.getElementById('registerError').classList.remove('d-none'); document.getElementById('registerAlert').classList.add('d-none'); return false;} document.getElementById('registerError').classList.add('d-none'); document.getElementById('registerAlert').classList.remove('d-none'); this.reset(); return false;"
                >
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regFirst"
                        className="form-label fw-bold small"
                      >
                        First Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <span className="bi bi-person text-primary" />
                        </span>
                        <input
                          type="text"
                          id="regFirst"
                          className="form-control"
                          placeholder="First name"
                          required=""
                        />
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regLast"
                        className="form-label fw-bold small"
                      >
                        Last Name
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <span className="bi bi-person-badge text-primary" />
                        </span>
                        <input
                          type="text"
                          id="regLast"
                          className="form-control"
                          placeholder="Last name"
                          required=""
                        />
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regEmail"
                        className="form-label fw-bold small"
                      >
                        Email Address
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <span className="bi bi-envelope text-primary" />
                        </span>
                        <input
                          type="email"
                          id="regEmail"
                          className="form-control"
                          placeholder="name@example.com"
                          required=""
                        />
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regPhone"
                        className="form-label fw-bold small"
                      >
                        Mobile Number
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light fw-bold text-primary">
                          +91
                        </span>
                        <input
                          type="tel"
                          id="regPhone"
                          className="form-control"
                          placeholder={9876543210}
                          pattern="[0-9]{10}"
                          maxLength={10}
                          required=""
                        />
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regCity"
                        className="form-label fw-bold small"
                      >
                        City
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <span className="bi bi-geo-alt text-primary" />
                        </span>
                        <input
                          type="text"
                          id="regCity"
                          className="form-control"
                          placeholder="e.g. Bengaluru"
                          required=""
                        />
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regGender"
                        className="form-label fw-bold small"
                      >
                        Preferred Category
                      </label>
                      <select
                        id="regGender"
                        className="form-select"
                        required=""
                      >
                        <option value="" selected="" disabled="">
                          Select preference...
                        </option>
                        <option>Men's Sports &amp; Running Shoes</option>
                        <option>Men's Casual Sneakers</option>
                        <option>Formal &amp; Party Footwear</option>
                        <option>All Lifestyle Deals</option>
                      </select>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regPass"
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
                          id="regPass"
                          className="form-control"
                          placeholder="Min. 6 characters"
                          minLength={6}
                          required=""
                        />
                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          aria-label="Show password"
                          onclick="var p=document.getElementById('regPass'); p.type=p.type==='password'?'text':'password';"
                        >
                          <span className="bi bi-eye" />
                        </button>
                      </div>
                    </div>
                    <div className="col-12 col-sm-6">
                      <label
                        htmlFor="regConfirm"
                        className="form-label fw-bold small"
                      >
                        Confirm Password
                      </label>
                      <div className="input-group">
                        <span className="input-group-text bg-light">
                          <span className="bi bi-shield-lock text-primary" />
                        </span>
                        <input
                          type="password"
                          id="regConfirm"
                          className="form-control"
                          placeholder="Re-enter password"
                          minLength={6}
                          required=""
                        />
                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          aria-label="Show confirm password"
                          onclick="var p=document.getElementById('regConfirm'); p.type=p.type==='password'?'text':'password';"
                        >
                          <span className="bi bi-eye" />
                        </button>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="regTerms"
                          required=""
                        />
                        <label
                          className="form-check-label small text-muted"
                          htmlFor="regTerms"
                        >
                          I agree to the{" "}
                          <a
                            href="services.html"
                            className="text-primary text-decoration-none fw-bold"
                          >
                            Terms of Use
                          </a>{" "}
                          and{" "}
                          <a
                            href="services.html"
                            className="text-primary text-decoration-none fw-bold"
                          >
                            Privacy Policy
                          </a>{" "}
                          of Flipkart App.
                        </label>
                      </div>
                    </div>
                    <div className="col-12 pt-1">
                      <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100 rounded-pill fw-bold shop-btn"
                      >
                        Create Account{" "}
                        <span className="bi bi-person-check-fill ms-1" />
                      </button>
                    </div>
                  </div>
                </form>
                <div className="auth-divider-text my-3">
                  <span>OR SIGN UP WITH</span>
                </div>
                <div className="row g-2 mb-3">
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
                      <span className="bi bi-phone me-1" /> Mobile OTP
                    </button>
                  </div>
                </div>
                <p className="text-center small text-muted mb-0">
                  Already have an account?{" "}
                  <a
                    href="login.html"
                    className="text-primary fw-bold text-decoration-none"
                  >
                    Sign In!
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
