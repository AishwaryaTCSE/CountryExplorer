import React from 'react';
import { Link } from 'react-router-dom';

const CountryCard = ({ name, population, region, capital, flag }) => {
  const countryPath = name.toLowerCase().replace(/\s/g, '-');

  return (
    <Link to={`/country/${countryPath}`} style={styles.cardLink}>
      <div style={styles.card}>
        <img src={flag} alt={`Flag of ${name}`} style={styles.flag} />
        <div style={styles.info}>
          <h3 style={styles.name}>{name}</h3>
          <p><strong>Population:</strong> {population.toLocaleString()}</p>
          <p><strong>Region:</strong> {region}</p>
          <p><strong>Capital:</strong> {capital}</p>
        </div>
      </div>
    </Link>
  );
};


const styles = {
    cardLink: {
        textDecoration: 'none',
        color: 'inherit',
    },
    card: {
        borderRadius: '5px',
        boxShadow: '0 0 7px rgba(0,0,0,0.1)',
        overflow: 'hidden',
        margin: '15px',
        maxWidth: '300px',
        transition: 'transform 0.2s',
    },
    flag: {
        width: '100%',
        height: '150px',
        objectFit: 'cover',
    },
    info: {
        padding: '20px',
    },
    name: {
        marginBottom: '10px',
    }
};

export default CountryCard;