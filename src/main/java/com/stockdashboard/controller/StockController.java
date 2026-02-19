package com.stockdashboard.controller;

import com.stockdashboard.model.StockData;
import com.stockdashboard.service.StockService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.ArrayList;

@RestController
@RequestMapping("/api/stocks")
@CrossOrigin(origins = "http://localhost:3001")
public class StockController {

    @Autowired  // Spring automatically injects StockService here
    private StockService stockService;

    // GET http://localhost:8080/api/stocks/IBM
    @GetMapping("/{symbol}")
    public StockData getStock(@PathVariable String symbol) {
        return stockService.getStockQuote(symbol);
    }

    // GET http://localhost:8080/api/stocks/batch?symbols=IBM,AAPL
    @GetMapping("/batch")
    public List<StockData> getMultipleStocks(@RequestParam String symbols) {
        List<StockData> results = new ArrayList<>();
        for (String symbol : symbols.split(",")) {
            results.add(stockService.getStockQuote(symbol.trim()));
        }
        return results;
    }
}