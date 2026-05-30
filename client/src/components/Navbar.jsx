import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "15px",
        display: "flex",
        gap: "20px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <Link to="/">Dashboard</Link>

      <Link to="/courses">
        Courses
      </Link>

      <Link to="/recommendations">
        Recommendations
      </Link>

      <Link to="/progress">
        Progress
      </Link>

      <Link to="/login">
        Login
      </Link>

      <Link to="/register">
        Register
      </Link>
    </nav>
  );
}

export default Navbar;