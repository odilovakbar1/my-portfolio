
import './Navbar.css';
import logo from "../../assets/ak-logo_488400-381.avif";
import { Link } from "react-scroll"; 

const Navbar = () => {
  return (
    <div className="navbar-header">
      <div className="navbar-main">
        <div className="logo-div">
          <img className="logo" src={logo} alt="Logo" />
          <h2>Akbar Odilov</h2>
        </div>

        <ul className='ul'>
          <li>
            <Link 
              to="about" 
              smooth={true} 
              duration={500}
              className="nav-link"
            >
              About
            </Link>
          </li>

          <li>
            <Link 
              to="cart-main" 
              smooth={true} 
              duration={500}
              className="nav-link"
            >
              Project
            </Link>
          </li>

          <li>
            <Link 
              to="skills" 
              smooth={true} 
              duration={500}
              className="nav-link"
            >
              Skills
            </Link>
          </li>

          <li>
            <Link 
              to="contact" 
              smooth={true} 
              duration={500}
              className="nav-link"
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;