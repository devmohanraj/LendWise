package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.EmiScheduleDto;
import com.loanmanagement.springapp.model.EmiSchedule;
import com.loanmanagement.springapp.model.Loan;
import com.loanmanagement.springapp.repository.EmiScheduleRepo;
import com.loanmanagement.springapp.util.EmiCalculator;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class EMICalculationService {
    private final EmiScheduleRepo emiScheduleRepo;
    private final EmiCalculator emiCalculator;

    public EMICalculationService(EmiScheduleRepo emiScheduleRepo, EmiCalculator emiCalculator) {
        this.emiScheduleRepo = emiScheduleRepo;
        this.emiCalculator = emiCalculator;
    }

    public List<EmiSchedule> generateSchedule(Loan loan) {
        List<EmiSchedule> schedules = new ArrayList<>();
        double balance = loan.getLoanAmount();
        double monthlyRate = loan.getInterestRate() / 12 / 100;

        for (int month = 1; month <= loan.getTenureMonths(); month++) {
            double interest = emiCalculator.round(balance * monthlyRate);
            double principal = emiCalculator.round(loan.getEmiAmount() - interest);
            balance = emiCalculator.round(Math.max(0, balance - principal));

            EmiSchedule row = new EmiSchedule();
            row.setLoan(loan);
            row.setEmiNumber(month);
            row.setDueDate(LocalDate.now().plusMonths(month));
            row.setEmiAmount(loan.getEmiAmount());
            row.setPrincipalAmount(principal);
            row.setInterestAmount(interest);
            row.setBalanceAfterPayment(balance);
            schedules.add(row);
        }
        return emiScheduleRepo.saveAll(schedules);
    }

    public List<EmiScheduleDto> getSchedule(Long loanId) {
        return emiScheduleRepo.findByLoanLoanIdOrderByEmiNumber(loanId)
                .stream()
                .map(EmiScheduleDto::new)
                .toList();
    }
}
