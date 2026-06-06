import React from "react";

export default function TodoFilter({ filter, setFilter }) {
  return (
    <div className="filter">
      <button onClick={() => setFilter("ALL")}>
        All
      </button>
      <button onClick={() => setFilter("COMPLETED")}>
        Completed
      </button>
      <button onClick={() => setFilter("PENDING")}>
        Pending
      </button>
    </div>
  );
}

