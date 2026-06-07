package com.loanmanagement.springapp.controller;

import com.loanmanagement.springapp.dto.PaymentRequest;
import com.loanmanagement.springapp.dto.PaymentResponse;
import com.loanmanagement.springapp.model.Payment;
import com.loanmanagement.springapp.service.PaymentService;
import jakarta.validation.Valid;
import java.security.Principal;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PaymentResponse recordPayment(@Valid @RequestBody PaymentRequest request) {
        return toResponse(paymentService.recordPayment(request));
    }

    @GetMapping("/loan/{loanId}")
    public List<PaymentResponse> getByLoan(@PathVariable Long loanId) {
        return toResponses(paymentService.getPaymentsByLoan(loanId));
    }

    @GetMapping
    public List<PaymentResponse> getAllPayments() {
        return toResponses(paymentService.getAllPayments());
    }

    @GetMapping("/my")
    public List<PaymentResponse> myPayments(Principal principal) {
        return toResponses(paymentService.getMyPayments(principal.getName()));
    }

    private List<PaymentResponse> toResponses(List<Payment> payments) {
        if (payments == null || payments.isEmpty()) {
            return Collections.emptyList();
        }
        return payments.stream().map(this::toResponse).collect(Collectors.toList());
    }

    private PaymentResponse toResponse(Payment payment) {
        Long loanId = payment.getLoan() != null ? payment.getLoan().getLoanId() : null;
        Long customerId = null;
        if (payment.getLoan() != null && payment.getLoan().getCustomer() != null) {
            customerId = payment.getLoan().getCustomer().getCustomerId();
        }
        return new PaymentResponse(
                payment.getPaymentId(),
                payment.getAmount(),
                payment.getPaymentDate(),
                loanId,
                customerId
        );
    }
}
