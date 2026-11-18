import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Aptitude from './pages/Aptitude';
import Quiz from './pages/Quiz';
import Experience from './pages/Experience';
import ShareExperience from './pages/ShareExperience';
import Loading from './pages/Loading';
import Dsa from './pages/Dsa';
import Notes from './pages/Notes';
import Progress from './pages/Progress';
import Saved from './pages/Saved';
import MockInterview from './pages/MockInterview';

// Main App component routing all pages & legacy .html paths
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/aptitude" element={<Aptitude />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/share-experience" element={<ShareExperience />} />
        <Route path="/loading" element={<Loading />} />
        <Route path="/dsa" element={<Dsa />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/mock-interview" element={<MockInterview />} />

        {/* Legacy .html Routes for Backwards Compatibility */}
        <Route path="/index.html" element={<Home />} />
        <Route path="/signin.html" element={<SignIn />} />
        <Route path="/signup.html" element={<SignUp />} />
        <Route path="/dashboard.html" element={<Dashboard />} />
        <Route path="/aptitude.html" element={<Aptitude />} />
        <Route path="/quiz.html" element={<Quiz />} />
        <Route path="/experience.html" element={<Experience />} />
        <Route path="/share-experience.html" element={<ShareExperience />} />
        <Route path="/loading.html" element={<Loading />} />
        <Route path="/dsa.html" element={<Dsa />} />
        <Route path="/notes.html" element={<Notes />} />
        <Route path="/progress.html" element={<Progress />} />
        <Route path="/saved.html" element={<Saved />} />
        <Route path="/mock-interview.html" element={<MockInterview />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
