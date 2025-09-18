import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const CountryDetailPage = () => {
  const { countryName } = useParams(); 
  const navigate = useNavigate();
  
  const [countryData, setCountryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const apiFriendlyName = countryName.replace(/-/g, ' '); 
  const COUNTRY_API = `https://restcountries.com/v3.1/name/${apiFriendlyName}`;

  useEffect(() => {
    const fetchCountryDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(COUNTRY_API);
        setCountryData(response.data[0]); 
        setLoading(false);
      } catch (err) {
        console.error("Error fetching country details:", err);
        setError("Country not found or an error occurred.");
        setLoading(false);
      }
    };
    fetchCountryDetails();
  }, [countryName]); 
  const formatCurrencies = (currencies) => {
    if (!currencies) return 'N/A';
    return Object.values(currencies).map(c => c.name).join(', ');
  };

  const formatLanguages = (languages) => {
    if (!languages) return 'N/A';
    return Object.values(languages).join(', ');
  };

  if (loading) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Loading country details...</h2>;
  }

  if (error) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>Error: {error}</h2>;
  }

  if (!countryData) {
      return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>No country data available.</h2>;
  }

  // Destructure and process data
  const {
      name, 
      flags, 
      population, 
      region, 
      subregion, 
      capital, 
      tld, 
      currencies, 
      languages,
  } = countryData;
  const nativeNameKey = name.nativeName ? Object.keys(name.nativeName)[0] : null;
  const nativeName = nativeNameKey ? name.nativeName[nativeNameKey].common : 'N/A';

  return (
    <div style={styles.container}>
      <button onClick={() => navigate(-1)} style={styles.backButton}>&larr; Back</button>
      
      <div style={styles.detailCard}>
        <img src={flags.svg} alt={`Flag of ${name.common}`} style={styles.detailFlag} />
        
        <div style={styles.details}>
          <h1>{name.common}</h1>

          <div style={styles.infoGrid}>
            <div>
              <p><strong>Native Name:</strong> {nativeName}</p>
              <p><strong>Population:</strong> {population.toLocaleString()}</p>
              <p><strong>Region:</strong> {region}</p>
              <p><strong>Sub Region:</strong> {subregion || 'N/A'}</p>
              <p><strong>Capital:</strong> {capital ? capital[0] : 'N/A'}</p>
            </div>
            <div>
              <p><strong>Top Level Domain:</strong> {tld ? tld[0] : 'N/A'}</p>
              <p><strong>Currencies:</strong> {formatCurrencies(currencies)}</p>
              <p><strong>Languages:</strong> {formatLanguages(languages)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple inline styles
const styles = {
    container: {
        padding: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
    },
    backButton: {
        padding: '10px 20px',
        backgroundColor: 'white',
        border: 'none',
        borderRadius: '5px',
        boxShadow: '0 0 5px rgba(0,0,0,0.2)',
        cursor: 'pointer',
        marginBottom: '30px',
    },
    detailCard: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '50px',
        alignItems: 'center',
    },
    detailFlag: {
        width: '100%',
        maxWidth: '500px',
        height: 'auto',
        boxShadow: '0 0 10px rgba(0,0,0,0.2)',
    },
    details: {
        flex: 1,
        minWidth: '300px',
    },
    infoGrid: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '40px',
        marginTop: '20px',
    }
};

export default CountryDetailPage;