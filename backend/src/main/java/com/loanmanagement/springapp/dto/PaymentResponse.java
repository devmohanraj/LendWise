package com.loanmanagement.springapp.dto;

import java.time.LocalDate;

public class PaymentResponse {
    private Long paymentId;
    private double amount;
    private LocalDate paymentDate;
    private Long loanId;
    private Long customerId;

    public PaymentResponse(Long paymentId, double amount, LocalDate paymentDate, Long loanId, Long customerId) {
        this.paymentId = paymentId;
        this.amount = amount;
        this.paymentDate = paymentDate;
        this.loanId = loanId;
        this.customerId = customerId;
    }

    public Long getPaymentId() {
        return paymentId;
    }

    public double getAmount() {
        return amount;
    }

    public LocalDate getPaymentDate() {
        return paymentDate;
    }

    public Long getLoanId() {
        return loanId;
    }

    public Long getCustomerId() {
        return customerId;
    }
}
