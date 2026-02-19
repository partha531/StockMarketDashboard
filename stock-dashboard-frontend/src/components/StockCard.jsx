import React from 'react';

const StockCard = ({ stock }) => {
  const isPositive = stock.change >= 0;

  return (
    <div style={styles.card}>
      <h2 style={styles.symbol}>{stock.symbol}</h2>
      <p style={styles.date}>Updated: {stock.lastUpdated}</p>
      <p style={styles.price}>${stock.price.toFixed(2)}</p>
      <p style={{ ...styles.change, color: isPositive ? '#16a34a' : '#dc2626' }}>
        {isPositive ? '▲' : '▼'} {Math.abs(stock.change).toFixed(2)} ({stock.changePercent.toFixed(2)}%)
      </p>
      <p style={styles.volume}>Vol: {stock.volume.toLocaleString()}</p>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '20px',
    width: '200px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    cursor: 'pointer'
  },
  symbol: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#1e293b',
    margin: '0 0 4px 0'
  },
  date: {
    fontSize: '12px',
    color: '#94a3b8',
    margin: '0 0 8px 0'
  },
  price: {
    fontSize: '28px',
    fontWeight: '600',
    color: '#0f172a',
    margin: '0 0 4px 0'
  },
  change: {
    fontSize: '14px',
    fontWeight: '500',
    margin: '0 0 8px 0'
  },
  volume: {
    fontSize: '12px',
    color: '#94a3b8',
    margin: '0'
  }
};

export default StockCard;