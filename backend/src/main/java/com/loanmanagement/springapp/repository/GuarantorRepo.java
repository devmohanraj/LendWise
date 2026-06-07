package com.loanmanagement.springapp.repository;

import com.loanmanagement.springapp.model.Guarantor;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GuarantorRepo extends JpaRepository<Guarantor, Long> {
    List<Guarantor> findByLoanLoanId(Long loanId);
}
