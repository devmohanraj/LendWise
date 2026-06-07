package com.loanmanagement.springapp.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.Positive;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class Loan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long loanId;

    @Positive
    private double loanAmount;

    private double interestRate;

    @Positive
    private int tenureMonths;

    private String purpose;

    @Enumerated(EnumType.STRING)
    private LoanStatus status = LoanStatus.PENDING;

    private double emiAmount;
    private double totalInterest;
    private double totalPayable;
    private double remainingBalance;
    private LocalDate applicationDate;
    private LocalDate approvalDate;
    private LocalDate nextEmiDate;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "customer_id")
    private Customer customer;

    @ManyToOne
    @JoinColumn(name = "loan_type_id")
    private LoanType loanType;

    @JsonIgnore
    @OneToMany(mappedBy = "loan", cascade = CascadeType.ALL)
    private List<Payment> payments = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "loan", cascade = CascadeType.ALL)
    private List<Guarantor> guarantors = new ArrayList<>();

    @JsonIgnore
    @OneToMany(mappedBy = "loan", cascade = CascadeType.ALL)
    private List<EmiSchedule> emiSchedules = new ArrayList<>();
}
