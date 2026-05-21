import React from 'react';
import MapComponent from './components/MapComponent';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>O'zbekiston Joylashuv Xaritasi</h1>
        <p>API dan olingan ma'lumotlar asosida shakllangan interaktiv xarita</p>
      </header>
      
      <main className="main-content">
        <MapComponent />
      </main>
      
      <footer className="app-footer">
        <p>&copy; 2026 Location Map App. Barcha huquqlar himoyalangan.</p>
      </footer>
    </div>
  );
}

export default App;
