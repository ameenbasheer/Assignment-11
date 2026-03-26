import { Link } from "react-router-dom";

function About() {
    return (
        <div>
            <h1>About</h1>
            <p>This app demonstrates React Router navigation.</p>

            <Link to="/">Go Back Home</Link>
        </div>
    );
}

export default About;