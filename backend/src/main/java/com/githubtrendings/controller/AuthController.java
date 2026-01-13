package com.githubtrendings.controller;

import com.githubtrendings.dto.UserDTO;
import com.githubtrendings.entity.User;
import com.githubtrendings.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", allowedHeaders = "*")
public class AuthController {
    
    private final UserRepository userRepository;
    
    /**
     * 获取当前用户信息
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(@RequestHeader(value = "Authorization", required = false) String token) {
        try {
            // 这里应该从 token 中提取用户信息
            // 为了演示，返回 null 表示未认证
            if (token == null || token.isEmpty()) {
                return ResponseEntity.ok(null);
            }
            
            // 实际应用中应该验证 JWT token
            return ResponseEntity.ok(null);
        } catch (Exception e) {
            log.error("Failed to get current user", e);
            return ResponseEntity.status(500).body(Map.of("error", "Failed to get user info"));
        }
    }
    
    /**
     * 用户登出
     */
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        return ResponseEntity.ok(Map.of("success", true));
    }
    
    /**
     * 用户登录或注册
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        try {
            String openId = request.get("openId");
            String name = request.get("name");
            String email = request.get("email");
            String loginMethod = request.get("loginMethod");
            
            User user = userRepository.findByOpenId(openId)
                    .orElseGet(() -> {
                        User newUser = User.builder()
                                .openId(openId)
                                .name(name)
                                .email(email)
                                .loginMethod(loginMethod)
                                .role(User.UserRole.USER)
                                .createdAt(LocalDateTime.now())
                                .updatedAt(LocalDateTime.now())
                                .lastSignedIn(LocalDateTime.now())
                                .build();
                        return userRepository.save(newUser);
                    });
            
            user.setLastSignedIn(LocalDateTime.now());
            user.setUpdatedAt(LocalDateTime.now());
            userRepository.save(user);
            
            return ResponseEntity.ok(UserDTO.fromEntity(user));
        } catch (Exception e) {
            log.error("Login failed", e);
            return ResponseEntity.status(500).body(Map.of("error", "Login failed"));
        }
    }
}
