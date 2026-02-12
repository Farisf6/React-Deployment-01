import React, { useState } from "react";
import QuoteCard from "./components/QuoteCard";
import Navbar from "./components/Navbar";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [quote, setQuote] = useState("Click the button to generate a quote");
  const [activePage, setActivePage] = useState("home");


  const quotes = [
    "Success is built daily.",
    "Stay consistent.",
    "Small progress is still progress.",
    "Discipline beats motivation.",
    "You are stronger than you think."
  ];

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className={darkMode ? "bg-dark text-light min-vh-100" : "bg-light text-dark min-vh-100"}>

      <Navbar 
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        onChangePage={setActivePage}
      />

      <div className="container pt-5 text-center">
        <h1>Quote Generator</h1>

        {activePage === "home" && (
          <>
            <QuoteCard 
              quote={quote}
              onGenerate={generateQuote}
            />
          </>
        )}

        {activePage === "about" && (
          <div className="card p-4 mt-4 shadow">
            <h3>About This App</h3>
            <p className="mt-3">
              This is a React Quote Generator built using:
            </p>
            <ul>
              <li>React useState</li>
              <li>Props</li>
              <li>Component Structure</li>
              <li>Bootstrap Styling</li>
            </ul>
            <p>
              It demonstrates state management, conditional rendering, and parent-child communication.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
