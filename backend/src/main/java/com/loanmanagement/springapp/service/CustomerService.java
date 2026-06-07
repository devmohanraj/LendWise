package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.CustomerRequest;
import com.loanmanagement.springapp.exception.ResourceNotFoundException;
import com.loanmanagement.springapp.model.Customer;
import com.loanmanagement.springapp.repository.CustomerRepo;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class CustomerService {
    private final CustomerRepo customerRepo;

    public CustomerService(CustomerRepo customerRepo) {
        this.customerRepo = customerRepo;
    }

    public List<Customer> getAllCustomers() {
        return customerRepo.findAll();
    }

    public Customer getCustomer(Long id) {
        return customerRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
    }

    public Customer getMyProfile(String email) {
        return customerRepo.findByUserEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Customer profile not found"));
    }

    public Customer addCustomer(CustomerRequest request) {
        Customer customer = new Customer();
        copy(request, customer);
        return customerRepo.save(customer);
    }

    public Customer updateCustomer(Long id, CustomerRequest request) {
        Customer customer = getCustomer(id);
        copy(request, customer);
        return customerRepo.save(customer);
    }

    public Customer updateMyProfile(String email, CustomerRequest request) {
        Customer customer = getMyProfile(email);
        copy(request, customer);
        return customerRepo.save(customer);
    }

    private void copy(CustomerRequest request, Customer customer) {
        customer.setCustomerName(request.getCustomerName());
        customer.setEmail(request.getEmail());
        customer.setPhoneNumber(request.getPhoneNumber());
        customer.setAddress(request.getAddress());
        customer.setCreditScore(request.getCreditScore());
    }
}
