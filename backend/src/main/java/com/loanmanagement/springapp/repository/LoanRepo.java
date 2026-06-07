package com.loanmanagement.springapp.repository;

import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.model.LoanStatus;
import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanRepo extends JpaRepository<Loan, Long> {
    Page<Loan> findByStatus(LoanStatus status, Pageable pageable);
    Page<Loan> findByCustomerCustomerNameContainingIgnoreCase(String customerName, Pageable pageable);
    List<Loan> findByCustomerUserEmail(String email);
    List<Loan> findByCustomerUserEmailAndStatus(String email, LoanStatus status);
    long countByStatus(LoanStatus status);
}
