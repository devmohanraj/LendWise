package com.loanmanagement.springapp.controller;

import com.loanmanagement.springapp.dto.DashboardResponse;
import com.loanmanagement.springapp.service.DashboardService;
import java.security.Principal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/admin")
    public DashboardResponse adminDashboard() {
        return dashboardService.adminDashboard();
    }

    @GetMapping("/customer")
    public DashboardResponse customerDashboard(Principal principal) {
        return dashboardService.customerDashboard(principal.getName());
    }
}
