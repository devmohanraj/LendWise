package com.loanmanagement.springapp.controller;

import com.loanmanagement.springapp.dto.GuarantorRequest;
import com.loanmanagement.springapp.model.Guarantor;
import com.loanmanagement.springapp.service.GuarantorService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/guarantors")
public class GuarantorController {
    private final GuarantorService guarantorService;

    public GuarantorController(GuarantorService guarantorService) {
        this.guarantorService = guarantorService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Guarantor addGuarantor(@Valid @RequestBody GuarantorRequest request) {
        return guarantorService.addGuarantor(request);
    }

    @GetMapping("/loan/{loanId}")
    public List<Guarantor> getByLoan(@PathVariable Long loanId) {
        return guarantorService.getByLoan(loanId);
    }
}
