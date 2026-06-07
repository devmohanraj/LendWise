package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.exception.ResourceNotFoundException;
import com.loanmanagement.springapp.model.LoanType;
import com.loanmanagement.springapp.repository.LoanTypeRepo;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class LoanTypeService {
    private final LoanTypeRepo loanTypeRepo;

    public LoanTypeService(LoanTypeRepo loanTypeRepo) {
        this.loanTypeRepo = loanTypeRepo;
    }

    public List<LoanType> getActiveLoanTypes() {
        return loanTypeRepo.findByActiveTrue();
    }

    public LoanType save(LoanType loanType) {
        return loanTypeRepo.save(loanType);
    }

    public LoanType update(Long id, LoanType request) {
        LoanType loanType = getLoanType(id);
        loanType.setTypeName(request.getTypeName());
        loanType.setDescription(request.getDescription());
        loanType.setInterestRate(request.getInterestRate());
        loanType.setActive(request.isActive());
        return loanTypeRepo.save(loanType);
    }

    public void delete(Long id) {
        LoanType loanType = getLoanType(id);
        loanType.setActive(false);
        loanTypeRepo.save(loanType);
    }

    public LoanType getLoanType(Long id) {
        return loanTypeRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Loan type not found"));
    }
}
