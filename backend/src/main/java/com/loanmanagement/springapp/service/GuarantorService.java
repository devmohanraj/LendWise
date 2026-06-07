package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.GuarantorRequest;
import com.loanmanagement.springapp.exception.ResourceNotFoundException;
import com.loanmanagement.springapp.model.Guarantor;
import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.repository.GuarantorRepo;
import com.loanmanagement.springapp.repository.LoanRepo;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class GuarantorService {
    private final GuarantorRepo guarantorRepo;
    private final LoanRepo loanRepo;

    public GuarantorService(GuarantorRepo guarantorRepo, LoanRepo loanRepo) {
        this.guarantorRepo = guarantorRepo;
        this.loanRepo = loanRepo;
    }

    public Guarantor addGuarantor(GuarantorRequest request) {
        Loan loan = loanRepo.findById(request.getLoanId())
                .orElseThrow(() -> new ResourceNotFoundException("Loan not found"));
        Guarantor guarantor = new Guarantor();
        guarantor.setLoan(loan);
        guarantor.setGuarantorName(request.getGuarantorName());
        guarantor.setEmail(request.getEmail());
        guarantor.setPhoneNumber(request.getPhoneNumber());
        return guarantorRepo.save(guarantor);
    }

    public List<Guarantor> getByLoan(Long loanId) {
        return guarantorRepo.findByLoanLoanId(loanId);
    }
}
