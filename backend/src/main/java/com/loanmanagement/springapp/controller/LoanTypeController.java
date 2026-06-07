package com.loanmanagement.springapp.controller;

import com.loanmanagement.springapp.model.LoanType;
import com.loanmanagement.springapp.service.LoanTypeService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/loan-types")
public class LoanTypeController {
    private final LoanTypeService loanTypeService;

    public LoanTypeController(LoanTypeService loanTypeService) {
        this.loanTypeService = loanTypeService;
    }

    @GetMapping
    public List<LoanType> getLoanTypes() {
        return loanTypeService.getActiveLoanTypes();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LoanType addLoanType(@Valid @RequestBody LoanType loanType) {
        return loanTypeService.save(loanType);
    }

    @PutMapping("/{id}")
    public LoanType updateLoanType(@PathVariable Long id, @Valid @RequestBody LoanType loanType) {
        return loanTypeService.update(id, loanType);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteLoanType(@PathVariable Long id) {
        loanTypeService.delete(id);
    }
}
