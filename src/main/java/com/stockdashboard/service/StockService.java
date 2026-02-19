package com.stockdashboard.service;

import com.stockdashboard.model.StockData;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.json.simple.JSONObject;
import org.json.simple.parser.JSONParser;

@Service  // Tells Spring: this class contains business logic
public class StockService {

    @Value("${alphavantage.api.key}")  // Reads API key from application.properties
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    // RestTemplate is Spring's built-in HTTP client to call external APIs

    public StockData getStockQuote(String symbol) {
        // Build the URL to call Alpha Vantage
        String url = "https://www.alphavantage.co/query?function=GLOBAL_QUOTE"
                + "&symbol=" + symbol
                + "&apikey=" + apiKey;
        try {
            // Call the API and get response as a String
            String response = restTemplate.getForObject(url, String.class);

            // Parse the JSON response
            JSONParser parser = new JSONParser();
            JSONObject json = (JSONObject) parser.parse(response);
            JSONObject quote = (JSONObject) json.get("Global Quote");

            // Map the response fields to our StockData model
            StockData stock = new StockData();
            stock.setSymbol(symbol.toUpperCase());
            stock.setCompanyName(symbol.toUpperCase());
            stock.setPrice(Double.parseDouble((String) quote.get("05. price")));
            stock.setChange(Double.parseDouble((String) quote.get("09. change")));
            stock.setChangePercent(Double.parseDouble(
                    ((String) quote.get("10. change percent")).replace("%", "")
            ));
            stock.setVolume(Long.parseLong((String) quote.get("06. volume")));
            stock.setLastUpdated((String) quote.get("07. latest trading day"));

            return stock;

        } catch (Exception e) {
            throw new RuntimeException("Failed to fetch data for: " + symbol);
        }
    }
}
