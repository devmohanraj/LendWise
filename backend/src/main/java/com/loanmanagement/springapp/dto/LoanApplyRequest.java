package com.loanmanagement.springapp.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoanApplyRequest {
    @Positive
    private double loanAmount;

    @Positive
    private int tenureMonths;

    @NotNull
    private Long loanTypeId;

    private String purpose;
}
