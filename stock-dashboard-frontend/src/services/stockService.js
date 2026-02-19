import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api/stocks';

// Fetch a single stock
export const fetchStock = async (symbol) => {
  const response = await axios.get(`${BASE_URL}/${symbol}`);
  return response.data;
};

// Fetch multiple stocks at once
export const fetchMultipleStocks = async (symbols) => {
  const response = await axios.get(`${BASE_URL}/batch?symbols=${symbols}`);
  return response.data;
};