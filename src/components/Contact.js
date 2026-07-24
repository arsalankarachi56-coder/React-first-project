import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-heading">

        <h4>CONTACT US</h4>

        <h2>Let's Build Something Amazing Together</h2>

        <p>
          Have an idea? We'd love to hear about your project.
          Feel free to contact us anytime.
        </p>

      </div>

      <div className="contact-content">

        <div className="contact-info">

          <div className="info-card">
            <div className="icon">E</div>

            <div>
              <h3>Email</h3>
              <p>technova@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <div className="icon">P</div>

            <div>
              <h3>Phone</h3>
              <p>+92 300 1234567</p>
            </div>
          </div>

          <div className="info-card">
            <div className="icon">L</div>

            <div>
              <h3>Location</h3>
              <p>Karachi, Pakistan</p>
            </div>
          </div>

        </div>

        <form className="contact-form">

          <h3>Send Message</h3>

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            rows="5"
            placeholder="Your Message"
          ></textarea>

          <button type="button">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;