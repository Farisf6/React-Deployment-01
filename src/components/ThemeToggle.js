import React from "react";

function ThemeToggle({ darkMode, onToggle }) {
  return (
    <div className="mt-4">
      <button
        className={darkMode ? "btn btn-light" : "btn btn-dark"}
        onClick={onToggle}
      >
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );
}

export default ThemeToggle;
