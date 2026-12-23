package com.example.study05.domain.users.entity;

import com.example.study05.domain.users.dto.UserResponse;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    private  int userId;
    private String username;
    private String password;
    private String name;
    private String email;

    public UserResponse toUserResp(){
        return new UserResponse(userId, username, name, email);
    }
}
