import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.min.js'
import LayoutApp from './LayoutApp'
import AboutUs from './components/pages/AboutUs'
import FeedbackUs from './components/pages/FeedbackUs'
import ServicesApp from './components/pages/ServicesApp'
import RegisterUs from './components/pages/RegisterApp'
import LoginUs from './components/pages/LoginUs'
import PageNotFound from './components/PageNotFound'
import './assets/customers/css/style.css'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<LayoutApp />} />
        <Route path='/about-us' element={<AboutUs />} />
        <Route path='/feedback-us' element={<FeedbackUs />} />
        <Route path='/our-services' element={<ServicesApp />} />
        <Route path='/register' element={<RegisterUs />} />
        <Route path='/login' element={<LoginUs />} />
        <Route path='*' element={<PageNotFound />} />
         
      </Routes>
    </Router> 
  </StrictMode>,
)
