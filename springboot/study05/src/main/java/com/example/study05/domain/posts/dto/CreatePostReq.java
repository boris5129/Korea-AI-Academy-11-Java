package com.example.study05.domain.posts.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreatePostReq {
    @Min(value = 1)
    private int userId;
    @Pattern(regexp = "^[가-힣a-zA-Z0-9]{2,}$", message = "제목은 2글자 이상이여야합니다.")
    private String title;
    @Pattern(regexp = "^[가-힣a-zA-Z0-9]{2,}$", message = "내용은 2글자 이상이여야합니다.")
    private String content;
}
