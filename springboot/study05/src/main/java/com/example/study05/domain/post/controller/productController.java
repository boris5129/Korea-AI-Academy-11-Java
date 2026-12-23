package com.example.study05.domain.post.controller;


import com.example.study05.domain.productsdto.CreateProductReq;
import com.example.study05.global.response.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@CrossOrigin
@RequestMapping("/api/products")
@RestController
public class productController {

    @PostMapping
    public ResponseEntity<ApiResponse<?>> create(@RequestBody CreateProductReq createProductReq){
        System.out.println(createProductReq);
        return ResponseEntity.ok(ApiResponse.ok());
    }
}
