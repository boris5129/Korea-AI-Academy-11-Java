package com.example.study06.domain.user.controller;

import com.example.study06.global.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    @GetMapping("/{userId}")
    public ResponseEntity<ApiResponse<?>> getUser(@PathVariable("userId") int userid){
        return ResponseEntity.ok(ApiResponse.ok("정상응답!!!!"));
    }
}
