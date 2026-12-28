package com.example.study06.domain.user.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class TokenPair {    //리스폰스할 최종 객체
    private String accessToken;
    private String refreshToken;
}
