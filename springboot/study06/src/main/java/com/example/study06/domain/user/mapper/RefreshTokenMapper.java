package com.example.study06.domain.user.mapper;

import com.example.study06.domain.user.entity.RefreshToken;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface RefreshTokenMapper {
    int insert(RefreshToken refreshToken);
}
