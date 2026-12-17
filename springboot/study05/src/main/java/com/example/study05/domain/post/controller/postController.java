package com.example.study05.domain.post.controller;

import com.example.study05.domain.dto.CreatePostReq;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController
@RequestMapping("/api/posts")
public class postController {

    @PostMapping
    public ResponseEntity<?> create(@RequestBody CreatePostReq createPostReq){
        System.out.println(createPostReq);
        return ResponseEntity.ok(null);
    }
    @GetMapping
    public ResponseEntity<?> getUsers(@RequestParam int id, @RequestParam int phone){
        System.out.println("id=" + id);
        System.out.println("연락처=" + phone);
        return ResponseEntity.ok(List.of());
    }
}
