import "./Cards.css";
import Card from "./Card";

function Cards() {
  return (
    <section className="projects" id="projects">

      <h4>OUR PROJECTS</h4>

      <h2>Featured Projects</h2>

      <div className="project-container">
        <Card />
        <Card />
        <Card />
      </div>

    </section>
  );
}

export default Cards;