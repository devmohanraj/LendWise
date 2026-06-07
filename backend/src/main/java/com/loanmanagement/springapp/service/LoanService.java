package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.LoanApplyRequest;
import com.loanmanagement.springapp.dto.LoanResponse;
import com.loanmanagement.springapp.exception.ResourceNotFoundException;
import com.loanmanagement.springapp.model.Customer;
import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.model.LoanStatus;
import com.loanmanagement.springapp.model.LoanType;
import com.loanmanagement.springapp.repository.CustomerRepo;
import com.loanmanagement.springapp.repository.LoanRepo;
import com.loanmanagement.springapp.repository.LoanTypeRepo;
import com.loanmanagement.springapp.util.EmiCalculator;
import java.time.LocalDate;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LoanService {
    private final LoanRepo loanRepo;
    private final CustomerRepo customerRepo;
    private final LoanTypeRepo loanTypeRepo;
    private final EMICalculationService emiCalculationService;
    private final EmiCalculator emiCalculator;

    public LoanService(LoanRepo loanRepo, CustomerRepo customerRepo, LoanTypeRepo loanTypeRepo,
                       EMICalculationService emiCalculationService, EmiCalculator emiCalculator) {
        this.loanRepo = loanRepo;
        this.customerRepo = customerRepo;
        this.loanTypeRepo = loanTypeRepo;
        this.emiCalculationService = emiCalculationService;
        this.emiCalculator = emiCalculator;
    }

    public Loan applyLoan(LoanApplyRequest request, String email) {
        Customer customer = customerRepo.findByUserEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));
        LoanType loanType = loanTypeRepo.findById(request.getLoanTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Loan type not found"));

        Loan loan = new Loan();
        loan.setCustomer(customer);
        loan.setLoanType(loanType);
        loan.setLoanAmount(request.getLoanAmount());
        loan.setInterestRate(loanType.getInterestRate());
        loan.setTenureMonths(request.getTenureMonths());
        loan.setPurpose(request.getPurpose());
        loan.setApplicationDate(LocalDate.now());
        loan.setRemainingBalance(request.getLoanAmount());
        return loanRepo.save(loan);
    }

    public Page<LoanResponse> getLoans(String status, String search, int page, int size) {
        PageRequest pageRequest = PageRequest.of(page, size);
        if (search != null && !search.isBlank()) {
            return loanRepo.findByCustomerCustomerNameContainingIgnoreCase(search, pageRequest).map(LoanResponse::new);
        }
        if (status != null && !status.isBlank()) {
            return loanRepo.findByStatus(LoanStatus.valueOf(status.toUpperCase()), pageRequest).map(LoanResponse::new);
        }
        return loanRepo.findAll(pageRequest).map(LoanResponse::new);
    }

    public List<LoanResponse> getMyLoans(String email) {
        return loanRepo.findByCustomerUserEmail(email).stream().map(LoanResponse::new).toList();
    }

    public Loan getLoan(Long id) {
        return loanRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Loan not found"));
    }

    @Transactional
    public Loan decideLoan(Long id, LoanStatus status) {
        Loan loan = getLoan(id);
        if (status == LoanStatus.APPROVED) {
            approveLoan(loan);
        } else if (status == LoanStatus.REJECTED) {
            loan.setStatus(LoanStatus.REJECTED);
        } else {
            throw new IllegalArgumentException("Admin can only approve or reject a pending loan");
        }
        return loanRepo.save(loan);
    }

    private void approveLoan(Loan loan) {
        double emi = emiCalculator.calculateEmi(loan.getLoanAmount(), loan.getInterestRate(), loan.getTenureMonths());
        double totalPayable = emiCalculator.round(emi * loan.getTenureMonths());
        loan.setStatus(LoanStatus.APPROVED);
        loan.setApprovalDate(LocalDate.now());
        loan.setEmiAmount(emi);
        loan.setTotalPayable(totalPayable);
        loan.setTotalInterest(emiCalculator.round(totalPayable - loan.getLoanAmount()));
        loan.setRemainingBalance(totalPayable);
        loan.setNextEmiDate(LocalDate.now().plusMonths(1));
        emiCalculationService.generateSchedule(loan);
    }

    public Loan closeLoan(Long id) {
        Loan loan = getLoan(id);
        loan.setRemainingBalance(0);
        loan.setStatus(LoanStatus.CLOSED);
        loan.setNextEmiDate(null);
        return loanRepo.save(loan);
    }
}
