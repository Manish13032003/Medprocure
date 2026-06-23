package com.medprocurehub.service;

import com.medprocurehub.dto.AuthResponseDto;
import com.medprocurehub.dto.LoginRequestDto;
import com.medprocurehub.dto.RegisterRequestDto;
import com.medprocurehub.entity.Role;
import com.medprocurehub.entity.SupplierVerificationStatus;
import com.medprocurehub.entity.Supplier;
import com.medprocurehub.entity.User;
import com.medprocurehub.entity.UserStatus;
import com.medprocurehub.repository.SupplierRepository;
import com.medprocurehub.repository.UserRepository;
import com.medprocurehub.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final SupplierRepository supplierRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository,
                       SupplierRepository supplierRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.supplierRepository = supplierRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
    }

    @Transactional
    public AuthResponseDto register(RegisterRequestDto request) {
        String email = normalize(request.getEmail()).toLowerCase();
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email address already in use");
        }

        Role role = request.getRole() != null ? request.getRole() : Role.HOSPITAL;
        UserStatus status = role == Role.SUPPLIER ? UserStatus.PENDING : UserStatus.ACTIVE;
        User user = new User(
                normalize(request.getFullName()),
                email,
                passwordEncoder.encode(request.getPassword()),
                role,
                status
        );

        User saved = userRepository.save(user);
        String token = tokenProvider.generateToken(saved.getEmail());

        return new AuthResponseDto(token, saved.getId(), saved.getFullName(), saved.getEmail(), saved.getRole(), null, saved.getStatus());
    }

    public AuthResponseDto login(LoginRequestDto request) {
        String email = normalize(request.getEmail()).toLowerCase();
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword())
        );

        String token = tokenProvider.generateToken(email);
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("Invalid login credentials"));

        Supplier supplier = supplierRepository.findByUserEmail(user.getEmail()).orElse(null);
        SupplierVerificationStatus verificationStatus = supplier != null ? supplier.getVerificationStatus() : null;

        return new AuthResponseDto(token, user.getId(), user.getFullName(), user.getEmail(), user.getRole(), verificationStatus, user.getStatus());
    }

    private String normalize(String value) {
        return value == null ? "" : value.trim();
    }
}
