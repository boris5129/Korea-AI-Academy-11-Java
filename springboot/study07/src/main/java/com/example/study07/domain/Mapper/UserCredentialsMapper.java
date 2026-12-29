package com.example.study07.domain.Mapper;

import com.example.study07.domain.entity.UserCredentials;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface UserCredentialsMapper {
    int insert(UserCredentials userCredentials);
}
