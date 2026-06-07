package com.loanmanagement.springapp.controller;

import com.loanmanagement.springapp.dto.LoanApplyRequest;
import com.loanmanagement.springapp.dto.LoanDecisionRequest;
import com.loanmanagement.springapp.dto.LoanResponse;
import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.service.LoanService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/loans")
public class LoanController {
    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Loan applyLoan(@Valid @RequestBody LoanApplyRequest request, Principal principal) {
        return loanService.applyLoan(request, principal.getName());
    }

    @GetMapping
    public Page<LoanResponse> getLoans(@RequestParam(required = false) String status,
                                       @RequestParam(required = false) String search,
                                       @RequestParam(defaultValue = "0") int page,
                                       @RequestParam(defaultValue = "8") int size) {
        return loanService.getLoans(status, search, page, size);
    }

    @GetMapping("/my")
    public List<LoanResponse> getMyLoans(Principal principal) {
        return loanService.getMyLoans(principal.getName());
    }

    @GetMapping("/{id}")
    public Loan getLoan(@PathVariable Long id) {
        return loanService.getLoan(id);
    }

    @PutMapping("/{id}/decision")
    public Loan decideLoan(@PathVariable Long id, @Valid @RequestBody LoanDecisionRequest request) {
        return loanService.decideLoan(id, request.getStatus());
    }

    @PutMapping("/{id}/close")
    public Loan closeLoan(@PathVariable Long id) {
        return loanService.closeLoan(id);
    }
}
