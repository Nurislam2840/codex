import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './App.css';

const rootEl = document.getElementById('root');
const splash = document.getElementById('splash-screen');

// স্প্ল্যাশ স্ক্রিন রিমুভ করার ফাংশন
const removeSplash = () => {
  if (!splash) return;
  splash.style.opacity = '0';
  // ক্লিক ব্লক করা বন্ধ করে দেবে
  splash.style.pointerEvents = 'none'; 
  setTimeout(() => {
    if (splash.parentNode) splash.parentNode.removeChild(splash);
  }, 500); // CSS ট্রানজিশনের জন্য ৫০০ মিলিসেকেন্ড অপেক্ষা
};

// React রেন্ডার
ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// অ্যাপ লোড হওয়ার ৮০০ মিলিসেকেন্ড পর স্প্ল্যাশ স্ক্রিন সরিয়ে ফেলবে
setTimeout(removeSplash, 800);