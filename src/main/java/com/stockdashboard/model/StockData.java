package com.stockdashboard.model;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;

@Data               // Lombok: auto-generates getters & setters
@AllArgsConstructor // Lombok: auto-generates constructor with all fields
@NoArgsConstructor  // Lombok: auto-generates empty constructor
public class StockData {
    private String symbol;        // e.g. "AAPL"
    private String companyName;   // e.g. "Apple Inc"
    private double price;         // e.g. 189.50
    private double change;        // e.g. +2.30
    private double changePercent; // e.g. +1.23%
    private long volume;          // e.g. 54000000
    private String lastUpdated;   // e.g. "2025-02-19"
}