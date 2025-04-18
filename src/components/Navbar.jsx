import { useState } from "react";
import "./Navbar.css"; // Import the CSS file

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // State to track menu visibility

  return (
    <nav className="navBar">
      <img src="/images/Frame 92.png" alt="Logo" />

      {/* Hamburger Menu Button */}
      <div className="menu-btn" onClick={() => setIsOpen(true)}>
        ☰
      </div>

      {/* Side Menu */}
      <div className={`side-menu ${isOpen ? "open" : ""}`}>
        {/* Close (X) Button */}
        <div className="close-btn" onClick={() => setIsOpen(false)}>
          ✖
        </div>

        <a href="#"><img src="/images/Vector2 (16).png" alt="Link 1" /></a>
        <a href="#"><img src="/images/Vector2 (14).png" alt="Link 2" /></a>
        <a href="#"><img src="/images/Group2.png" alt="Link 3" /></a>
        <a href="#"><img src="/images/Group2 (1).png" alt="Link 4" /></a>
      </div>
    </nav>
  );
};

export default Navbar;