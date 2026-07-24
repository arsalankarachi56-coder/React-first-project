import "./Card.css";
import cardImage from "../assets/card.jpg";

function Card() {

    return (

        <div className="project-card">

            <img
                src={cardImage} alt="project"/>

            <div className="project-content">

                <h3>React Dashboard</h3>

                <p>

                    Modern dashboard with clean UI,
                    responsive layout and smooth design.

                </p>

                <button>

                    View Project

                </button>

            </div>

        </div>

    )

}

export default Card;