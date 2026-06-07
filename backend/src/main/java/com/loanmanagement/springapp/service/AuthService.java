package com.loanmanagement.springapp.service;

import com.loanmanagement.springapp.dto.AuthRequest;
import com.loanmanagement.springapp.dto.AuthResponse;
import com.loanmanagement.springapp.dto.RegisterRequest;
import com.loanmanagement.springapp.model.Customer;
import com.loanmanagement.springapp.model.Role;
import com.loanmanagement.springapp.model.User;
import com.loanmanagement.springapp.repository.CustomerRepo;
import com.loanmanagement.springapp.repository.UserRepo;
import com.loanmanagement.springapp.security.JwtUtil;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepo userRepo;
    private final CustomerRepo customerRepo;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthService(UserRepo userRepo, CustomerRepo customerRepo, PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager, JwtUtil jwtUtil) {
        this.userRepo = userRepo;
        this.customerRepo = customerRepo;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepo.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email is already registered");
        }
        User user = new User();
        user.setUsername(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setMobile(request.getPhoneNumber());
        user.setRole(Role.CUSTOMER);
        userRepo.save(user);

        Customer customer = new Customer();
        customer.setCustomerName(request.getName());
        customer.setEmail(request.getEmail());
        customer.setPhoneNumber(request.getPhoneNumber());
        customer.setAddress(request.getAddress());
        customer.setCreditScore(request.getCreditScore());
        customer.setUser(user);
        customerRepo.save(customer);

        return new AuthResponse(jwtUtil.generateToken(user.getEmail(), user.getRole().name()),
                user.getRole().name(), user.getUsername());
    }

    public AuthResponse login(AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));
        User user = userRepo.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));
        return new AuthResponse(jwtUtil.generateToken(user.getEmail(), user.getRole().name()),
                user.getRole().name(), user.getUsername());
    }
}
