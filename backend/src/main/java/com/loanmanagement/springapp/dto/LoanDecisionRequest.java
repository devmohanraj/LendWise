package com.loanmanagement.springapp.dto;

import com.loanmanagement.springapp.model.LoanStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class LoanDecisionRequest {
    @NotNull
    private LoanStatus status;
}
