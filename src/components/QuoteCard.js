import React from "react";

function QuoteCard({ quote, onGenerate }) {
  return (
    <div className="card p-4 mt-4 shadow">
      <p className="fs-4 mb-3">
        {quote}
      </p>

      <button 
        className="btn btn-success"
        onClick={onGenerate}
      >
        Generate Quote
      </button>
    </div>
  );
}

export default QuoteCard;
