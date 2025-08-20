import { useState } from "react";
import "./Navbar.css"; // Import the CSS file
import logo from "../assets/Frame 92.png";
import vec1 from '../assets/Vector2 (16).png';
import vec2 from '../assets/Vector2 (15).png';
import vec3 from '../assets/Vector2 (14).png';
import vec4 from '../assets/Vector2 (15).png';
import { useContext }  from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom"; // Import Link for navigation


const Navbar = () => { 
  const [isOpen, setIsOpen] = useState(false);
    const { cartItems } = useContext(CartContext);

     const cartCount = cartItems ? cartItems.length:0 // ✅ derived from context

  return (
    <nav className="navBar">
<Link to="/">
  <img src={logo} alt="Logo" className="logo" />
</Link>

      {/* Cart icon + badge */}
     <div className="nav-icons desktop-cart">
  <Link to="/cart" className="cart-link">
    <i className="fa fa-shopping-cart" aria-hidden="true" />
    {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
  </Link>
</div>

      {/* Hamburger (hidden when menu is open) */}
      {!isOpen && (
        <div className="menu-btn" onClick={() => setIsOpen(true)} aria-label="Open menu">
          ☰
        </div>
      )}

      {/* Side Menu */}
      <div className={`side-menu ${isOpen ? "open" : ""}`}>
        <div className="close-btn" onClick={() => setIsOpen(false)} aria-label="Close menu">
          ✖
        </div>


            {/* Cart icon inside side menu (mobile/tablet) */}
     <div className="nav-icons side-cart">
  <Link to="/cart" className="cart-link">
    <i className="fa fa-shopping-cart" aria-hidden="true" />
    {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
  </Link>
</div>

        <a href="#"><img src={vec1} alt="Link 1" /></a>
         <Link to="/cart">
    <img src={vec2} alt="Cart Icon" style={{ cursor: "pointer" }} />
  </Link>
        <a href="#"><img src={vec3} alt="Link 3" /></a>
        <a href="#"><img src={vec4} alt="Link 4" /></a>
      </div>

    
    </nav>
  );
};

export default Navbar;