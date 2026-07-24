import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h4>WHY CHOOSE US</h4>

      <h2>We Create Better Experiences</h2>

      <div className="feature-container">

        <div className="feature-box">
          <h3>Fast Performance</h3>
          <p>
            Optimized websites that load quickly and perform smoothly.
          </p>
        </div>

        <div className="feature-box">
          <h3>Responsive Design</h3>
          <p>
            Looks beautiful on desktop, tablet and mobile devices.
          </p>
        </div>

        <div className="feature-box">
          <h3>Clean Code</h3>
          <p>
            Organized, reusable and easy-to-understand React components.
          </p>
        </div>

        <div className="feature-box">
          <h3>24/7 Support</h3>
          <p>
            We are always available to help our clients whenever needed.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Features;