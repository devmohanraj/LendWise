package com.loanmanagement.springapp.dto;

import com.loanmanagement.springapp.model.EmiSchedule;
import lombok.Getter;

@Getter
public class EmiScheduleDto {
    private final int emiNumber;
    private final String dueDate;
    private final double emiAmount;
    private final double principalAmount;
    private final double interestAmount;
    private final double balanceAfterPayment;
    private final String status;

    public EmiScheduleDto(EmiSchedule emi) {
        this.emiNumber = emi.getEmiNumber();
        this.dueDate = emi.getDueDate().toString();
        this.emiAmount = emi.getEmiAmount();
        this.principalAmount = emi.getPrincipalAmount();
        this.interestAmount = emi.getInterestAmount();
        this.balanceAfterPayment = emi.getBalanceAfterPayment();
        this.status = emi.getStatus().name();
    }
}
