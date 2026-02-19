import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import StockCard from './components/StockCard';
import StockChart from './components/StockChart';
import { fetchStock, fetchMultipleStocks } from './services/stockService';

const DEFAULT_SYMBOLS = ['IBM', 'AAPL', 'GOOGL', 'TSLA', 'MSFT'];

function App() {
  const [stocks, setStocks] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load default stocks on startup
  useEffect(() => {
    const loadDefaults = async () => {
      try {
        const data = await fetchMultipleStocks(DEFAULT_SYMBOLS.join(','));
        setStocks(data);
      } catch (err) {
        setError('Failed to load stocks. Is the backend running?');
      } finally {
        setLoading(false);
      }
    };
    loadDefaults();
  }, []);

  // Auto refresh every 60 seconds
  useEffect(() => {
    const interval = setInterval(async () => {
      const symbols = stocks.map(s => s.symbol).join(',');
      if (symbols) {
        const data = await fetchMultipleStocks(symbols);
        setStocks(data);
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [stocks]);

  const handleSearch = async (symbol) => {
    try {
      setError('');
      const stock = await fetchStock(symbol);
      setStocks(prev => {
        const exists = prev.find(s => s.symbol === symbol);
        return exists ? prev : [...prev, stock];
      });
      // Simulate chart data
      const fakeChart = Array.from({ length: 10 }, (_, i) => ({
        time: `${9 + i}:00`,
        price: +(stock.price + (Math.random() - 0.5) * 5).toFixed(2)
      }));
      setChartData(fakeChart);
      setSelectedStock(stock.symbol);
    } catch (err) {
      setError(`Could not find stock: ${symbol}`);
    }
  };

  const handleCardClick = (stock) => {
    const fakeChart = Array.from({ length: 10 }, (_, i) => ({
      time: `${9 + i}:00`,
      price: +(stock.price + (Math.random() - 0.5) * 5).toFixed(2)
    }));
    setChartData(fakeChart);
    setSelectedStock(stock.symbol);
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📈 Stock Market Dashboard</h1>
      <p style={styles.subtitle}>Real-time stock prices • Auto-refreshes every 60s</p>

      <SearchBar onSearch={handleSearch} />

      {error && <p style={styles.error}>{error}</p>}

      {loading ? (
        <p style={styles.loading}>Loading stocks...</p>
      ) : (
        <div style={styles.cardContainer}>
          {stocks.map(stock => (
            <div key={stock.symbol} onClick={() => handleCardClick(stock)}>
              <StockCard stock={stock} />
            </div>
          ))}
        </div>
      )}

      {selectedStock && (
        <StockChart data={chartData} symbol={selectedStock} />
      )}
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    backgroundColor: '#f1f5f9',
    padding: '40px'
  },
  title: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#1d4ed8',
    margin: '0 0 8px 0'
  },
  subtitle: {
    color: '#64748b',
    marginBottom: '32px'
  },
  cardContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px'
  },
  error: {
    color: '#dc2626',
    marginBottom: '16px'
  },
  loading: {
    color: '#64748b'
  }
};

export default App;
