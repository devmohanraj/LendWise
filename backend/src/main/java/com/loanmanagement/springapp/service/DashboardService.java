package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.DashboardResponse;
import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.model.LoanStatus;
import com.loanmanagement.springapp.repository.CustomerRepo;
import com.loanmanagement.springapp.repository.LoanRepo;
import com.loanmanagement.springapp.repository.PaymentRepo;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    private final CustomerRepo customerRepo;
    private final LoanRepo loanRepo;
    private final PaymentRepo paymentRepo;

    public DashboardService(CustomerRepo customerRepo, LoanRepo loanRepo, PaymentRepo paymentRepo) {
        this.customerRepo = customerRepo;
        this.loanRepo = loanRepo;
        this.paymentRepo = paymentRepo;
    }

    public DashboardResponse adminDashboard() {
        return new DashboardResponse(
                customerRepo.count(),
                loanRepo.count(),
                loanRepo.countByStatus(LoanStatus.APPROVED),
                loanRepo.countByStatus(LoanStatus.PENDING),
                paymentRepo.totalCollected(),
                0,
                0,
                0
        );
    }

    public DashboardResponse customerDashboard(String email) {
        List<Loan> activeLoans = loanRepo.findByCustomerUserEmailAndStatus(email, LoanStatus.APPROVED);
        double balance = activeLoans.stream().mapToDouble(Loan::getRemainingBalance).sum();
        double upcomingEmi = activeLoans.stream().mapToDouble(Loan::getEmiAmount).sum();
        return new DashboardResponse(0, 0, 0, 0, 0, activeLoans.size(), balance, upcomingEmi);
    }
}
