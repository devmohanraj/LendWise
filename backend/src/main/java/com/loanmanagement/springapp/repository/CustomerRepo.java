package com.loanmanagement.springapp.repository;

import com.loanmanagement.springapp.model.Customer;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepo extends JpaRepository<Customer, Long> {
    Optional<Customer> findByUserEmail(String email);
    Optional<Customer> findByEmail(String email);
}
