import { Link } from "react-router";
import "./styles.css";

export const Navbar = () => {
  return (
    <nav>
      <div className="container m-auto">
        <div className="d-flex space-x-4">
          <Link to="/">Home</Link>
          <Link to="/registration">Registration</Link>
          <Link to="/hotel">Hotel</Link>
          <Link to="/events">Events</Link>
        </div>
      </div>
    </nav>
  );
};
