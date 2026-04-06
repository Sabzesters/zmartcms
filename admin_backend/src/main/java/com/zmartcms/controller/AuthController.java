package com.zmartcms.controller;

import com.zmartcms.dto.ApiResponse;
import com.zmartcms.dto.LoginRequest;
import com.zmartcms.dto.LoginResponse;
import com.zmartcms.entity.AdminUser;
import com.zmartcms.repository.UserRepository;
import com.zmartcms.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(UserRepository userRepository,
                          PasswordEncoder passwordEncoder,
                          JwtUtil jwtUtil) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@RequestBody LoginRequest request) {
        AdminUser user = userRepository.findByUsername(request.getUsername())
                .orElse(null);

        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return ResponseEntity.status(401)
                    .body(ApiResponse.error("Invalid username or password"));
        }

        if (user.getStatus() == null || !user.getStatus()) {
            return ResponseEntity.status(403)
                    .body(ApiResponse.error("Account is disabled"));
        }

        if (user.getUserRole() == null || user.getUserRole().getStatus() == null || !user.getUserRole().getStatus()) {
            return ResponseEntity.status(403)
                    .body(ApiResponse.error("Account role is disabled"));
        }

        String role = user.getUserRole().getName();
        String token = jwtUtil.generateToken(user.getUsername(), role);

        LoginResponse response = new LoginResponse(
                token,
                user.getUsername(),
                role,
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getId()
        );

        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<LoginResponse>> me() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return ResponseEntity.status(401)
                    .body(ApiResponse.error("Not authenticated"));
        }

        String username = auth.getName();
        AdminUser user = userRepository.findByUsername(username)
                .orElse(null);

        if (user == null) {
            return ResponseEntity.status(404)
                    .body(ApiResponse.error("User not found"));
        }

        String role = user.getUserRole() != null ? user.getUserRole().getName() : "USER";

        LoginResponse response = new LoginResponse(
                null,
                user.getUsername(),
                role,
                user.getFirstName(),
                user.getLastName(),
                user.getEmail(),
                user.getId()
        );

        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
