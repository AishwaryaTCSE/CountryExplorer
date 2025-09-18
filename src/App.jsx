import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CountryDetailPage from './pages/CountryDetailPage'; 
function App() {
  return (
    <Router>
      <header style={styles.header}>
        <h2 style={styles.title}>Country Explorer</h2>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/country/:countryName" element={<CountryDetailPage />} />
        </Routes>
      </main>
    </Router>
  );
}

const styles = {
    header: {
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        padding: '20px 30px',
        marginBottom: '10px',
    },
    title: {
        margin: 0,
    }
}

export default App;