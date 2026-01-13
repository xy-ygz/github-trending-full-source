package com.githubtrendings.dto;

import com.githubtrendings.entity.User;
import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    private Integer id;
    private String openId;
    private String name;
    private String email;
    private String loginMethod;
    private String role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime lastSignedIn;
    
    public static UserDTO fromEntity(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .openId(user.getOpenId())
                .name(user.getName())
                .email(user.getEmail())
                .loginMethod(user.getLoginMethod())
                .role(user.getRole().name())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .lastSignedIn(user.getLastSignedIn())
                .build();
    }
}
