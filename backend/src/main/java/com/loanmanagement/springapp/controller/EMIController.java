package com.loanmanagement.springapp.controller;

import com.loanmanagement.springapp.dto.EmiScheduleDto;
import com.loanmanagement.springapp.service.EMICalculationService;
import com.loanmanagement.springapp.util.EmiCalculator;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/emi")
public class EMIController {
    private final EMICalculationService emiCalculationService;
    private final EmiCalculator emiCalculator;

    public EMIController(EMICalculationService emiCalculationService, EmiCalculator emiCalculator) {
        this.emiCalculationService = emiCalculationService;
        this.emiCalculator = emiCalculator;
    }

    @GetMapping("/calculate")
    public double calculate(@RequestParam double amount, @RequestParam double rate, @RequestParam int months) {
        return emiCalculator.calculateEmi(amount, rate, months);
    }

    @GetMapping("/schedule/{loanId}")
    public List<EmiScheduleDto> schedule(@PathVariable Long loanId) {
        return emiCalculationService.getSchedule(loanId);
    }
}
