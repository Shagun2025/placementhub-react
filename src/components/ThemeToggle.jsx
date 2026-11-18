import React, { useState, useEffect } from 'react';

// Reusable ThemeToggle component
export default function ThemeToggle({ id = 'themeToggle', className = 'theme-toggle' }) {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    // Check saved theme preference from localStorage or body classes
    const savedTheme = localStorage.getItem('theme');
    const quizTheme = localStorage.getItem('placementhubTheme');
    const lightActive =
      savedTheme === 'light-theme' ||
      savedTheme === 'light' ||
      quizTheme === 'light' ||
      document.body.classList.contains('light-theme');

    setIsLight(lightActive);
    if (lightActive) {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    } else {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
    }
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);

    if (nextLight) {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light-theme');
      localStorage.setItem('placementhubTheme', 'light');
    } else {
      document.body.classList.remove('light-theme');
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark-theme');
      localStorage.setItem('placementhubTheme', 'dark');
    }
  };

  return (
    <div
      id={id}
      className={className}
      onClick={toggleTheme}
      style={{ cursor: 'pointer' }}
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
    >
      <div className="toggle-circle">{isLight ? '☀️' : '🌙'}</div>
    </div>
  );
}
