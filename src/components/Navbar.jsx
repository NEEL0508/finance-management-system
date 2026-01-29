import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);

  return (
    <div style={{ padding: "10px", borderBottom: "1px solid black" }}>
      <Link to="/">Home</Link>

      {isLoggedIn ? (
        <>
          {" | "}
          <Link to="/dashboard">Dashboard</Link>
          {" | "}
          <button
            onClick={() => setIsLoggedIn(false)}
            style={{ marginLeft: "10px" }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          {" | "}
          <Link to="/login">Login</Link>
          {" | "}
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
}

export default Navbar;
