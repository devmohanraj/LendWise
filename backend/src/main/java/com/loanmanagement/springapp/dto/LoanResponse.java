package com.loanmanagement.springapp.dto;

import com.loanmanagement.springapp.model.Loan;
import lombok.Getter;

@Getter
public class LoanResponse {
    private final Long loanId;
    private final String customerName;
    private final String loanType;
    private final double loanAmount;
    private final double interestRate;
    private final int tenureMonths;
    private final String status;
    private final double emiAmount;
    private final double totalPayable;
    private final double remainingBalance;
    private final String nextEmiDate;

    public LoanResponse(Loan loan) {
        this.loanId = loan.getLoanId();
        this.customerName = loan.getCustomer().getCustomerName();
        this.loanType = loan.getLoanType().getTypeName();
        this.loanAmount = loan.getLoanAmount();
        this.interestRate = loan.getInterestRate();
        this.tenureMonths = loan.getTenureMonths();
        this.status = loan.getStatus().name();
        this.emiAmount = loan.getEmiAmount();
        this.totalPayable = loan.getTotalPayable();
        this.remainingBalance = loan.getRemainingBalance();
        this.nextEmiDate = loan.getNextEmiDate() == null ? null : loan.getNextEmiDate().toString();
    }
}
