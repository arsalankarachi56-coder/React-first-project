import "./Services.css";

function Services(){

    return(

        <section className="services" id="services">

            <h4>OUR SERVICES</h4>

            <h2>

                What We Provide

            </h2>

            <div className="service-container">

                <div className="service-card">

                    <h3>Web Development</h3>

                    <p>

                        Modern responsive websites
                        built using React.

                    </p>

                </div>

                <div className="service-card">

                    <h3>UI / UX Design</h3>

                    <p>

                        Beautiful layouts with
                        clean user experience.

                    </p>

                </div>

                <div className="service-card">

                    <h3>React Applications</h3>

                    <p>

                        Fast and optimized
                        frontend applications.

                    </p>

                </div>

            </div>

        </section>

    )

}

export default Services;