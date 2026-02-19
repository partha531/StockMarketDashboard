import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState('');

  const handleSearch = () => {
    if (input.trim()) onSearch(input.trim().toUpperCase());
    setInput('');
  };

  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Enter stock symbol (e.g. IBM)"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        style={styles.input}
      />
      <button onClick={handleSearch} style={styles.button}>
        Search
      </button>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    gap: '10px',
    marginBottom: '24px'
  },
  input: {
    padding: '10px 16px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    width: '300px',
    outline: 'none'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default SearchBar;