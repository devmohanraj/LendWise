package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.PaymentRequest;
import com.loanmanagement.springapp.exception.ResourceNotFoundException;
import com.loanmanagement.springapp.model.EmiStatus;
import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.model.LoanStatus;
import com.loanmanagement.springapp.model.Payment;
import com.loanmanagement.springapp.repository.EmiScheduleRepo;
import com.loanmanagement.springapp.repository.LoanRepo;
import com.loanmanagement.springapp.repository.PaymentRepo;
import com.loanmanagement.springapp.util.EmiCalculator;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {
    private final PaymentRepo paymentRepo;
    private final LoanRepo loanRepo;
    private final EmiScheduleRepo emiScheduleRepo;
    private final EmiCalculator emiCalculator;

    public PaymentService(PaymentRepo paymentRepo, LoanRepo loanRepo, EmiScheduleRepo emiScheduleRepo,
                          EmiCalculator emiCalculator) {
        this.paymentRepo = paymentRepo;
        this.loanRepo = loanRepo;
        this.emiScheduleRepo = emiScheduleRepo;
        this.emiCalculator = emiCalculator;
    }

    @Transactional
    public Payment recordPayment(PaymentRequest request) {
        Loan loan = loanRepo.findById(request.getLoanId())
                .orElseThrow(() -> new ResourceNotFoundException("Loan not found"));
        if (loan.getStatus() != LoanStatus.APPROVED) {
            throw new IllegalArgumentException("Payments are allowed only for approved loans");
        }

        Payment payment = new Payment();
        payment.setLoan(loan);
        payment.setAmount(request.getAmount());
        payment.setPaymentDate(LocalDate.now());
        paymentRepo.save(payment);

        double newBalance = emiCalculator.round(Math.max(0, loan.getRemainingBalance() - request.getAmount()));
        loan.setRemainingBalance(newBalance);
        markNextEmiPaid(loan);
        if (newBalance <= 0) {
            loan.setStatus(LoanStatus.CLOSED);
            loan.setNextEmiDate(null);
        } else {
            loan.setNextEmiDate(loan.getNextEmiDate() == null ? LocalDate.now().plusMonths(1) : loan.getNextEmiDate().plusMonths(1));
        }
        loanRepo.save(loan);
        return payment;
    }

    public List<Payment> getPaymentsByLoan(Long loanId) {
        return paymentRepo.findByLoanLoanId(loanId);
    }

    public List<Payment> getAllPayments() {
        return paymentRepo.findAll();
    }

    public List<Payment> getMyPayments(String email) {
        return paymentRepo.findByLoanCustomerUserEmail(email);
    }

    private void markNextEmiPaid(Loan loan) {
        emiScheduleRepo.findFirstByLoanLoanIdAndStatusOrderByEmiNumber(loan.getLoanId(), EmiStatus.PENDING)
                .ifPresent(emi -> {
                    emi.setStatus(EmiStatus.PAID);
                    emi.setPaidDate(LocalDate.now());
                    emiScheduleRepo.save(emi);
                });
    }
}
