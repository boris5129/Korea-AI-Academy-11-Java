package com.example.study05.domain.users.mapper;

import com.example.study05.domain.users.entity.User;
import jakarta.validation.constraints.Pattern;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface UserMapper {
    int insert(User user);
    User findByUsername(@Param("username") String username);
    List<User> findUsers(@Param("offset") int offset, @Param("size") int size);
    int countUsers();
}
