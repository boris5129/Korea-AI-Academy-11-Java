package com.example.study07.domain.controller;

import com.example.study07.domain.dto.LoginRequest;
import com.example.study07.domain.dto.SignupRequest;
import com.example.study07.domain.service.SignupService;
import com.example.study07.global.response.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/signup")
@RequiredArgsConstructor
public class SignupController {
    private final SignupService signupService;

    @PostMapping("/signup")
    public ResponseEntity<ApiResponse<?>> signup(@Valid @RequestBody SignupRequest signupRequest){
        signupService.signup(signupRequest);
        System.out.println(signupRequest);
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<?>> login(@Valid @RequestBody LoginRequest loginRequest){
        return ResponseEntity.ok(ApiResponse.ok(SignupService.login(loginRequest.getNickname(), loginRequest.getPassword())));
    }

}
