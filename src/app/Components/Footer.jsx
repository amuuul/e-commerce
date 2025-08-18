import React from 'react'

function Footer() {
  return (
    <>
    <footer>
  <div className="container footer">
    <div className="footer-grid">
      {/* Brand */}
      <div>
        <h3 style={{fontSize: 20, marginBottom: 8}}>Bhatbhateni</h3>
        <p>Nepal's No.1 Super Store — quality products at unbeatable prices since 1984.</p>
        <div style={{height: 12}} />
        <div className="social" aria-label="Social links">
          <a href="#" aria-label="Facebook">
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none"><path d="M14 9h3V6h-3a3 3 0 0 0-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
          </a>
          <a href="#" aria-label="Instagram">
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none"><rect x={3} y={3} width={18} height={18} rx={5} stroke="currentColor" strokeWidth="1.5" /><circle cx={12} cy={12} r={4} stroke="currentColor" strokeWidth="1.5" /><circle cx="17.5" cy="6.5" r={1} fill="currentColor" /></svg>
          </a>
          <a href="#" aria-label="Twitter">
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none"><path d="M21 5.5s-1.2.7-2 .8c.6-.4 1.3-1.2 1.5-2-0.7.4-1.7.9-2.5 1A3.3 3.3 0 0 0 12 7.8c0 .3 0 .6.1.9-3-.2-5.8-1.7-7.6-4.1-.3.5-.5 1.1-.5 1.8 0 1.2.6 2.3 1.6 3-.6 0-1.1-.2-1.6-.4 0 1.8 1.3 3.3 3 3.7-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.7A6.7 6.7 0 0 1 3 18.5 9.4 9.4 0 0 0 8.1 20c6.1 0 9.5-5.3 9.5-9.9v-.4c.7-.5 1.4-1.2 1.9-2.2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
      {/* Quick Links */}
      <div>
        <h3>Quick Links</h3>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Store Locations</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Gift Cards</a></li>
        </ul>
      </div>
      {/* Customer Support */}
      <div>
        <h3>Customer Support</h3>
        <ul>
          <li><a href="#">Contact Us</a></li>
          <li><a href="#">FAQs</a></li>
          <li><a href="#">Return &amp; Refund</a></li>
          <li><a href="#">Privacy Policy</a></li>
        </ul>
      </div>
      {/* Contact */}
      <div>
        <h3>Stay Connected</h3>
        <ul>
          <li>📞 +977-1-444-1234</li>
          <li>📍 Kathmandu, Nepal</li>
          <li><a href="#">info@bhatbhateni.example</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div className="foot-bottom">
    <div className="container inner">
      <div>© 2025 Bhatbhateni Super Store. All rights reserved.</div>
      <div className="legal">
        <a href="#">Terms</a>
        <a href="#">Cookies</a>
        <a href="#">Accessibility</a>
      </div>
    </div>
  </div>
</footer>

    </>
  )
}

export default Footer
