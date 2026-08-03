import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/">Home</Link>
      <br />
      <Link to="/products">Products</Link>
      <br />
      <Link to="/login">Login</Link>
    </nav>
  );
}

export default Navbar;