import React from "react";

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="container">
          <h1 className="logo lg-heading text-light">WT</h1>
          <ul className="nav-items">
            <li className="nav-item">
              <a href="./index">Home</a>
            </li>
            <li className="nav-item">
              <a href="./about">About</a>
            </li>
            <li className="nav-item">
              <a href="./contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>
      <div className="header-content">
        <h1 className="lg-heading text-light main-heading">travel the world</h1>
        <p className="text-light">
          travel the world, experience the greateness, it's the best gift given
          by nature
        </p>
        <a href="#" className="btn btn-primary text-red md-heading">
          Explore Places
        </a>
      </div>
    </header>
  );
}

export default Header;
