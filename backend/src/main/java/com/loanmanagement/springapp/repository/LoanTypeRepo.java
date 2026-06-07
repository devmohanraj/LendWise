package com.loanmanagement.springapp.repository;

import com.loanmanagement.springapp.model.LoanType;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LoanTypeRepo extends JpaRepository<LoanType, Long> {
    List<LoanType> findByActiveTrue();
    boolean existsByTypeNameIgnoreCase(String typeName);
}
