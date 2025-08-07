import { Link } from 'react-router-dom';
import "./header.css"; 
const Header = () => {
    return(
        <>
      <nav className="nav">
      <ul className="navlist">
        <h1 className="logo"> React 🌀</h1>
        <li className="navitem">
          <Link to="/" className="home">Home</Link>
        </li>
        <li className="navitem">
          <Link to="/pages" className="pages">Pages</Link>
        </li>
        <li className="navitem">
          <Link to="/signup" className="page">About Us</Link>
        </li>
        <li className="navitem">
          <Link to="/login" className="login">Contact </Link>
        </li>
      </ul>
    </nav>
        </>
    )
}
export default Header