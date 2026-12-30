package com.example.study07.domain.Mapper;

import com.example.study07.domain.entity.RefreshToken;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface RefreshTokenMapper {
    int insert(RefreshToken refreshToken);
}
