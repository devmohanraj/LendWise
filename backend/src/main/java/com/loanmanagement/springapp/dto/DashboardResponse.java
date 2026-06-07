package com.loanmanagement.springapp.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DashboardResponse {
    private long totalCustomers;
    private long totalLoans;
    private long approvedLoans;
    private long pendingLoans;
    private double totalPaymentsCollected;
    private long activeLoans;
    private double remainingBalance;
    private double upcomingEmi;
}
