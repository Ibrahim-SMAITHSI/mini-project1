import { useState } from "react";

function Header() {
  const [activeLink, setActiveLink] = useState("home");

  const handleClick = (e, id) => {
    e.preventDefault();
    setActiveLink(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <span className="logo-icon">✈</span>
          <h1 className="logo-text">Wanderlust</h1>
        </div>

        <nav className="header-nav">
          <a
            href="#home"
            className={`nav-link${activeLink === "home" ? " active" : ""}`}
            onClick={(e) => handleClick(e, "home")}
          >
            Home
          </a>
          <a
            href="#explore"
            className={`nav-link${activeLink === "explore" ? " active" : ""}`}
            onClick={(e) => handleClick(e, "explore")}
          >
            Explore
          </a>
          <a
            href="#about"
            className={`nav-link${activeLink === "about" ? " active" : ""}`}
            onClick={(e) => handleClick(e, "about")}
          >
            About
          </a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
