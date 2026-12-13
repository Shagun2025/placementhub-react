import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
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
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/loading" element={<Loading />} />

          {/* Protected Workspace Routes (Accessible after Sign In) */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/aptitude" element={<ProtectedRoute><Aptitude /></ProtectedRoute>} />
          <Route path="/quiz" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
          <Route path="/experience" element={<ProtectedRoute><Experience /></ProtectedRoute>} />
          <Route path="/share-experience" element={<ProtectedRoute><ShareExperience /></ProtectedRoute>} />
          <Route path="/dsa" element={<ProtectedRoute><Dsa /></ProtectedRoute>} />
          <Route path="/notes" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
          <Route path="/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
          <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
          <Route path="/mock-interview" element={<ProtectedRoute><MockInterview /></ProtectedRoute>} />

          {/* Legacy .html Routes for Backwards Compatibility */}
          <Route path="/index.html" element={<Home />} />
          <Route path="/signin.html" element={<SignIn />} />
          <Route path="/signup.html" element={<SignUp />} />
          <Route path="/loading.html" element={<Loading />} />
          <Route path="/dashboard.html" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/aptitude.html" element={<ProtectedRoute><Aptitude /></ProtectedRoute>} />
          <Route path="/quiz.html" element={<ProtectedRoute><Quiz /></ProtectedRoute>} />
          <Route path="/experience.html" element={<ProtectedRoute><Experience /></ProtectedRoute>} />
          <Route path="/share-experience.html" element={<ProtectedRoute><ShareExperience /></ProtectedRoute>} />
          <Route path="/dsa.html" element={<ProtectedRoute><Dsa /></ProtectedRoute>} />
          <Route path="/notes.html" element={<ProtectedRoute><Notes /></ProtectedRoute>} />
          <Route path="/progress.html" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
          <Route path="/saved.html" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
          <Route path="/mock-interview.html" element={<ProtectedRoute><MockInterview /></ProtectedRoute>} />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
