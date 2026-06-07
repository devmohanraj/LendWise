package com.loanmanagement.springapp.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class GuarantorRequest {
    @NotNull
    private Long loanId;

    @NotBlank
    private String guarantorName;

    @Email
    private String email;

    private String phoneNumber;
}
