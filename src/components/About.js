import "./About.css";
import aboutImage from "../assets/about.jpg";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-left">

        <h4>ABOUT US</h4>

        <h2>We Create Modern & Creative Digital Solutions</h2>

        <p>
          TechNova is a creative web agency passionate about building
          beautiful, fast and responsive websites using modern
          technologies like React.
        </p>

        <div className="about-points">

          <div className="point">✔ Responsive Design</div>

          <div className="point">✔ Clean Code</div>

          <div className="point">✔ Fast Performance</div>

          <div className="point">✔ Modern UI Design</div>

        </div>

        <button>Learn More</button>

      </div>

      <div className="about-right">

        <img src={aboutImage} alt="About"/>

      </div>

    </section>
  );
}

export default About;