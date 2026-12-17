package com.example.study05.domain.users.controller;

import com.example.study05.domain.users.dto.CreateUserReq;
import com.example.study05.global.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/users")
public class userController {

    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreateUserReq createUserReq){      //ResponseEntity 응답정보가 잇는 객체(상태,헤더,바디 등) 요청떄 제이슨객체로
        System.out.println(createUserReq);
        int newUserId = 101;
        return ResponseEntity.ok(ApiResponse.ok(newUserId)); // 매개변수의 자료형 확인
    }

    @GetMapping
    public ResponseEntity<?> getUsers(@RequestParam int page, @RequestParam int rowCount){
        System.out.println("페이지번호:" + page);
        System.out.println("row개수:" + rowCount);
        return ResponseEntity.ok(ApiResponse.ok(List.of()));
    }

    @GetMapping("/{id}")        //"/api/users" 이거 뒤에오고 아이디는 변수라 바뀔수있다.
    public ResponseEntity<?> getUser(@PathVariable int id){
        return ResponseEntity.ok(null);
    }
}
