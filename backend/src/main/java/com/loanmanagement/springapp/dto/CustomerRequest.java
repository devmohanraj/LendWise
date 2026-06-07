package com.loanmanagement.springapp.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CustomerRequest {
    @NotBlank
    private String customerName;

    @Email
    private String email;

    private String phoneNumber;
    private String address;

    @Min(300)
    @Max(900)
    private int creditScore;
}
