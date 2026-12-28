package com.example.study06.domain.user.controller;

import com.example.study06.domain.user.dto.LoginRequest;
import com.example.study06.domain.user.dto.SignupRequest;
import com.example.study06.domain.user.dto.TokenPair;
import com.example.study06.domain.user.service.AuthenticationService;
import com.example.study06.global.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor // 앞에서만 들어서 자동 객체주입
public class AuthenticationController {
    private final AuthenticationService authenticationService;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<?>> signup(@Valid @RequestBody SignupRequest signupRequest){
        System.out.println(signupRequest);
        authenticationService.signup(signupRequest);
        return ResponseEntity.ok(ApiResponse.ok());
    }
    @PostMapping
    public ResponseEntity<ApiResponse<TokenPair>> login(@Valid @RequestBody LoginRequest loginRequest){
        return ResponseEntity.ok(ApiResponse.ok(authenticationService.login(loginRequest.getNickname(), loginRequest.getPassword())));
    }
}
