package com.ecommerce.service;

import com.ecommerce.dto.*;
import com.ecommerce.model.Role;
import com.ecommerce.model.User;
import com.ecommerce.repository.UserRepository;
import com.ecommerce.security.JwtTokenProvider;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
@Slf4j
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    public AuthResponse login(LoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

            String token = jwtTokenProvider.generateToken(authentication);
            User user = userRepository.findByUsername(request.getUsername()).orElse(null);

            return AuthResponse.builder()
                    .token(token)
                    .user(mapUserToDto(user))
                    .success(true)
                    .message("Login successful")
                    .build();
        } catch (Exception e) {
            log.error("Login failed: {}", e.getMessage());
            return AuthResponse.builder()
                    .success(false)
                    .message("Invalid username or password")
                    .build();
        }
    }

    public AuthResponse register(RegisterRequest request) {
        try {
            // Check if username exists
            if (userRepository.existsByUsername(request.getUsername())) {
                return AuthResponse.builder()
                        .success(false)
                        .message("Username already exists")
                        .build();
            }

            // Check if email exists
            if (userRepository.existsByEmail(request.getEmail())) {
                return AuthResponse.builder()
                        .success(false)
                        .message("Email already exists")
                        .build();
            }

            // Validate password match
            if (!request.getPassword().equals(request.getConfirmPassword())) {
                return AuthResponse.builder()
                        .success(false)
                        .message("Passwords do not match")
                        .build();
            }

            // Create new user
            User newUser = User.builder()
                    .username(request.getUsername())
                    .email(request.getEmail())
                    .password(passwordEncoder.encode(request.getPassword()))
                    .firstName(request.getFirstName())
                    .lastName(request.getLastName())
                    .role(Role.USER)
                    .isActive(true)
                    .build();

            userRepository.save(newUser);

            // Generate token
            String token = jwtTokenProvider.generateTokenFromUsername(newUser.getUsername());

            return AuthResponse.builder()
                    .token(token)
                    .user(mapUserToDto(newUser))
                    .success(true)
                    .message("Registration successful")
                    .build();
        } catch (Exception e) {
            log.error("Registration failed: {}", e.getMessage());
            return AuthResponse.builder()
                    .success(false)
                    .message("Registration failed: " + e.getMessage())
                    .build();
        }
    }

    public Boolean validateToken(String token) {
        return jwtTokenProvider.validateToken(token);
    }

    private UserDto mapUserToDto(User user) {
        if (user == null)
            return null;
        return UserDto.builder()
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .phone(user.getPhone())
                .address(user.getAddress())
                .city(user.getCity())
                .state(user.getState())
                .postalCode(user.getPostalCode())
                .role(user.getRole())
                .isActive(user.getIsActive())
                .build();
    }
}
