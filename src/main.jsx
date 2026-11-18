import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Apply saved theme class to body before render to prevent theme flashing
const currentTheme = localStorage.getItem('theme');
const quizTheme = localStorage.getItem('placementhubTheme');
if (
  currentTheme === 'light-theme' ||
  currentTheme === 'light' ||
  quizTheme === 'light'
) {
  document.body.classList.add('light-theme');
  document.body.classList.remove('dark-theme');
} else {
  document.body.classList.add('dark-theme');
  document.body.classList.remove('light-theme');
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
