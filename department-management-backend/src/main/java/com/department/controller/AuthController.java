package com.department.controller;

import com.department.dto.AuthRequest;
import com.department.dto.AuthResponse;
import com.department.dto.RegisterRequest;
import com.department.entity.User;
import com.department.repository.UserRepository;
import com.department.security.JwtTokenProvider;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthController(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody AuthRequest loginRequest) {
        User user = userRepository.findByEmail(loginRequest.getEmail()).orElse(null);

        if (user == null || !passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Invalid email or password!");
            return ResponseEntity.badRequest().body(error);
        }

        String token = tokenProvider.generateTokenFromUsername(user.getEmail());
        AuthResponse response = new AuthResponse(token, user.getId(), user.getName(), user.getEmail(), user.getRole());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Email is already registered!");
            return ResponseEntity.badRequest().body(error);
        }

        String role = (registerRequest.getRole() != null && !registerRequest.getRole().isEmpty())
                ? registerRequest.getRole()
                : "ROLE_EMPLOYEE";

        User user = new User(
                null,
                registerRequest.getName(),
                registerRequest.getEmail(),
                passwordEncoder.encode(registerRequest.getPassword()),
                role,
                "ACTIVE"
        );

        userRepository.save(user);

        Map<String, Object> result = new HashMap<>();
        result.put("message", "User registered successfully!");
        result.put("user", user);

        return ResponseEntity.ok(result);
    }
}
