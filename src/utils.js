// Simple debounce helper for search input
export const debounce = (fn, delay = 400) => {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), delay);
  };
};

// Build a stable id because the API items don't include an ID.
// Use key fields that together should be unique enough.
export const buildMatchId = (m, index = 0) =>
  `${m.competition || "comp"}_${m.year || "year"}_${m.round || "round"}_${m.team1}_${m.team2}_${index}`;
