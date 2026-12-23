package com.example.study05.domain.post.controller;

import com.example.study05.domain.dto.CreatePostReq;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin
@RestController("oldPostController")
@RequestMapping("/api/posts")
public class postController {

//    @PostMapping   // posts.controller.PostController의 POST /api/posts와 중복되어 주석 처리
    public ResponseEntity<?> create(@RequestBody CreatePostReq createPostReq){
        System.out.println(createPostReq);
        return ResponseEntity.ok(null);
    }
    @GetMapping(params = {"id", "phone"})
    public ResponseEntity<?> getUsers(@RequestParam int id, @RequestParam int phone){
        System.out.println("id=" + id);
        System.out.println("연락처=" + phone);
        return ResponseEntity.ok(List.of());
    }
}
