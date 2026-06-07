package com.loanmanagement.springapp.util;

import org.springframework.stereotype.Component;

@Component
public class EmiCalculator {
    public double calculateEmi(double principal, double annualRate, int months) {
        double monthlyRate = annualRate / 12 / 100;
        if (monthlyRate == 0) {
            return round(principal / months);
        }
        double emi = principal * monthlyRate * Math.pow(1 + monthlyRate, months)
                / (Math.pow(1 + monthlyRate, months) - 1);
        return round(emi);
    }

    public double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
