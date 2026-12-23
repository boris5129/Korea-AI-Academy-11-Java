package com.example.study05.domain.posts.service;

import com.example.study05.domain.posts.dto.PostResp;
import com.example.study05.domain.posts.entity.Post;
import com.example.study05.domain.posts.mapper.PostMapper;
import com.example.study05.global.response.PageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PostService {
    private final PostMapper postMapper;

    public PageResponse<PostResp> getUsers(int page, int size) {
        int offset = (page - 1) * size;

        return new PageResponse<>(
                postMapper.findPosts(offset, size)
                        .stream()
                        .map(Post::toPostResp)
                        .toList(),
                page,
                size,
                postMapper.countPosts());
    }
}
