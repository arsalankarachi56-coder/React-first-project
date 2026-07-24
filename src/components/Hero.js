import "./Hero.css";
import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section  className="hero" id="home">

      <div className="hero-text">

        <h1>
          Build Amazing <br />
          <span>Websites With React</span>
        </h1>

        <p>
          We create modern, responsive and user-friendly websites
          that help businesses grow online. Our focus is clean
          design, fast performance and an excellent user experience.
        </p>

        <button className="hero-btn">
          Get Started
        </button>

      </div>

      <div className="hero-image">

        <img src={heroImage} alt="Hero" />

      </div>

    </section>
  );
}

export default Hero;