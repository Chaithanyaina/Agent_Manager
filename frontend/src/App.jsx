import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
// Correct the import path here
import { AuthProvider } from './hooks/useAuth.jsx'; 
import Background from './components/layout/Background';
import Navbar from './components/layout/Navbar'; // We will add this now

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="relative min-h-screen">
          <Background />
          <Navbar /> {/* Add the Navbar here */}
          <main className="relative z-10 pt-20"> {/* Add padding-top to avoid overlap with navbar */}
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/" element={<DashboardPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;