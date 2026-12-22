import React from 'react'
import HeaderApp from './HeaderApp'
import NavbarApp from './NavbarApp'
import FooterApp from './FooterApp'
import { Link } from 'react-router-dom'
export default function PageNotFound() {
return (
<>  
<HeaderApp />
<NavbarApp />
<section id="products" className="content-section container mt-5">
<div className="text-center mb-4" data-aos="fade-up" data-aos-duration={700}>
<span className="badge bg-danger rounded-pill px-3 py-2 mb-2 shadow-sm">
<h1 className="text-center fw-bold section-title text-white">404 Error</h1>
<span className="bi bi-lightning-charge-fill text-warning me-1" /> Page is Not Found
</span>
<h1 className="text-center fw-bold section-title">
<Link to="/"><button type='button' className='btn btn-md bg-danger text-white'>Go To Home</button></Link>
</h1>
<hr className="w-50 border border-1 border-dark mx-auto section-divider" />
</div>
</section>
<FooterApp />
</>
)
}
