package com.loanmanagement.springapp.repository;

import com.loanmanagement.springapp.model.Payment;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface PaymentRepo extends JpaRepository<Payment, Long> {
    List<Payment> findByLoanLoanId(Long loanId);
    List<Payment> findByLoanCustomerUserEmail(String email);

    @Query("select coalesce(sum(p.amount), 0) from Payment p")
    double totalCollected();
}
