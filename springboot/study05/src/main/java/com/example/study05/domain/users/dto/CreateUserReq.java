package com.example.study05.domain.users.dto;

import com.example.study05.domain.users.entity.User;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateUserReq {
//    @Pattern()
    private  String username;
    private  String password;
    private  String name;
    private  String email;

    public User toUser() {
        return new User(0, username, password, name, email);
    }
}
