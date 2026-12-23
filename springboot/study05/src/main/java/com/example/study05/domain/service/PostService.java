package com.example.study05.domain.service;


import com.example.study05.domain.dto.PostResp;
import com.example.study05.domain.entity.Post;
import com.example.study05.domain.mapper.PostMapper;
import com.example.study05.global.response.PageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service("oldPostService")
@RequiredArgsConstructor
public class PostService {
    private final PostMapper postMapper;

    public PageResponse<PostResp> getPost(int page, int size) {
        int offset = (page - 1) * size;
        List<PostResp> content = postMapper.findPost(offset, size).stream().map(Post::toPostResp).toList();
        int total = postMapper.countPosts();


        return new PageResponse<>(content, page, size, total);
    }
}

