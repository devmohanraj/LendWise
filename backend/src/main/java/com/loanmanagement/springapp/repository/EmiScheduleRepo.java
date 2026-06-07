package com.loanmanagement.springapp.repository;

import com.loanmanagement.springapp.model.EmiSchedule;
import com.loanmanagement.springapp.model.EmiStatus;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmiScheduleRepo extends JpaRepository<EmiSchedule, Long> {
    List<EmiSchedule> findByLoanLoanIdOrderByEmiNumber(Long loanId);
    Optional<EmiSchedule> findFirstByLoanLoanIdAndStatusOrderByEmiNumber(Long loanId, EmiStatus status);
}
