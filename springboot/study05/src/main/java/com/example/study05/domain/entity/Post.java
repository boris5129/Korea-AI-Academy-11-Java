package com.example.study05.domain.entity;

import com.example.study05.domain.dto.PostResp;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Post {
    private int postId;
    private int userId;
    private String title;
    private String content;
//    private LocalDateTime createAt;

    public PostResp toPostResp(){
        return new PostResp(postId, userId, title, content);
    }
}
