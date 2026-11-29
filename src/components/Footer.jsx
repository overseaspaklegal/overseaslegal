
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">

      <div className="container footer-main">

        {/* Brand Information */}
        <div>
          <Logo light />

          <p className="footer-about">
            Thoughtful legal guidance and support, with a
            focus on clarity, integrity and personal attention.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4>Explore</h4>

          <a href="#about">About us</a>
          <a href="#practice">Legal services</a>
          <a href="#contact">Request a call</a>
        </div>

        {/* Contact Information */}
        <div>
          <h4>Get in touch</h4>

          <a href="mailto:overseaspaklegal@gmail.com">
            overseaspaklegal@gmail.com
          </a>

          <a href="#contact">Send an enquiry</a>

          <span>By appointment</span>
        </div>

      </div>

      {/* Copyright */}
      <div className="container footer-bottom">

        <span>
          © {new Date().getFullYear()} Overseas Legal.
          All rights reserved.
        </span>

        <a href="#home">
          Back to top ↑
        </a>

      </div>

    </footer>
  );
}
