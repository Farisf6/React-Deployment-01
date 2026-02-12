import React from "react";

function Navbar({ darkMode, onToggleTheme, onChangePage }) {
  return (
    <div className={darkMode ? "bg-secondary" : "bg-info"}>
      <div className="container py-3 d-flex justify-content-between align-items-center">

        <h4 className="m-0 text-white">Quote App</h4>

        <div className="d-flex gap-2">
          
          <button 
            className="btn btn-light btn-sm"
            onClick={() => onChangePage("home")}
          >
            Quote Generator
          </button>

          <button 
            className="btn btn-warning btn-sm"
            onClick={onToggleTheme}
          >
            Toggle Theme
          </button>

          <button 
            className="btn btn-dark btn-sm"
            onClick={() => onChangePage("about")}
          >
            About
          </button>

        </div>

      </div>
    </div>
  );
}

export default Navbar;
