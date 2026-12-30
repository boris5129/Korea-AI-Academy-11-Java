package com.example.study07.domain.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserRoles {
    private int userId;
    private int roleId;
    private LocalDateTime grantedAt;

    private Role role;
}
