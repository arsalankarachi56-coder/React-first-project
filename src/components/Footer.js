import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-logo">
          <h2>TechNova</h2>

          <p>
            Building modern websites with React,
            creativity and clean code.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Services</li>
            <li>Projects</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>Email : technova@gmail.com</p>
          <p>Phone : +92 300 1234567</p>
          <p>Karachi, Pakistan</p>

        </div>

      </div>

      <hr />

      <p className="copy">
        © 2026 TechNova | Designed By Muhammad Arsalan
      </p>

    </footer>
  );
}

export default Footer;