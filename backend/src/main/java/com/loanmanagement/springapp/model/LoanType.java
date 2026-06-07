package com.loanmanagement.springapp.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import java.util.ArrayList;
import java.util.List;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class LoanType {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long loanTypeId;

    @NotBlank
    @Column(unique = true, nullable = false)
    private String typeName;

    private String description;

    @Positive
    private double interestRate;

    private boolean active = true;

    @JsonIgnore
    @OneToMany(mappedBy = "loanType", cascade = CascadeType.ALL)
    private List<Loan> loans = new ArrayList<>();
}
