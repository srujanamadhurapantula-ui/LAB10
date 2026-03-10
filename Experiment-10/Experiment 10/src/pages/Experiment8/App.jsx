import React, { useContext } from 'react';
import ThemeToggler from './components/ThemeToggler';
import UserProfile from './components/UserProfile';
import { ThemeContext, ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';

function AppContent() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`app-container ${theme}`}>
      <div className="content">
        <h1>Experiment 8: Global State</h1>

        <div className="components-grid">
          <ThemeToggler />
          <UserProfile />
        </div>

        <div className="note-card">
          <h4>Observation:</h4>
          <p>Watch render counts when toggling theme vs login state.</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
