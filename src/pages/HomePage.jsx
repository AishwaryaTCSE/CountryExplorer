import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CountryCard from '../components/CountryCard';

const HomePage = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const EUROPE_API = 'https://restcountries.com/v3.1/region/europe';

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(EUROPE_API);
        setCountries(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load countries. Please check the API.");
        setLoading(false);
      }
    };
    fetchCountries();
  }, []); 

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>Error: {error}</h2>;
  }

  return (
    <div style={styles.container}>
      <h1 style={{ width: '100%', textAlign: 'center', margin: '20px 0' }}>Countries in Europe</h1>
      <div style={styles.grid}>
        {countries.map((country) => (
          <CountryCard
            key={country.cca3} 
            name={country.name.common}
            population={country.population}
            region={country.region}
            capital={country.capital ? country.capital[0] : 'N/A'} 
            flag={country.flags.svg}
          />
        ))}
      </div>
    </div>
  );
};
const styles = {
    container: {
        padding: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '20px',
        justifyContent: 'center',
    },
};

export default HomePage;