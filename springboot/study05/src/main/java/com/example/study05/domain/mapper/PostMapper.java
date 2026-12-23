package com.example.study05.domain.mapper;

import com.example.study05.domain.entity.Post;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.springframework.stereotype.Component;

import java.util.List;

@Mapper
@Component("oldPostMapper")
public interface PostMapper {
    int insert(Post post);
    List<Post> findPost(@Param("offset") int offset, @Param("size") int size);
    int countPosts();
}

