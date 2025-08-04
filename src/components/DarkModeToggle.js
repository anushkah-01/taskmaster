import React from 'react';

function DarkModeToggle({ toggle, darkMode }) {
  return (
    <button className="dark-mode-toggle fade-in" onClick={toggle}>
      {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

export default DarkModeToggle;
