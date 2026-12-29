package com.example.study07.domain.Mapper;

import com.example.study07.domain.entity.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SignupMapper {
    User findUserByNickname(@Param("nickname") String nickname);
    int insert(User user);
}
