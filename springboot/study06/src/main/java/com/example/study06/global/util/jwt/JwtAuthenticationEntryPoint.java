package com.example.study06.global.util.jwt;

import com.example.study06.global.exception.ErrorCode;
import com.example.study06.global.response.ApiResponse;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;
import tools.jackson.databind.ObjectMapper;

import java.awt.*;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationEntryPoint implements AuthenticationEntryPoint {
    private final ObjectMapper objectMapper;

    @Override
    public void commence(HttpServletRequest request, HttpServletResponse response, AuthenticationException authException) throws IOException, ServletException {
        System.out.println("시큐리티 예외 터지면 이쪽으로 옴");
        ErrorCode errorCode = ErrorCode.UNAUTHENTICATED; // 여기에 에러오면 무조건 401
        if(request.getAttribute("jwtError") != null){
            errorCode = (ErrorCode) request.getAttribute("jwtError");//꺼낸다.
        }   //만약에 jwt에러가 들어왔다 그럼 jwt 에러 넣는다
        response.setStatus(errorCode.getStatus().value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding(StandardCharsets.UTF_8);
        response.getWriter().println(objectMapper.writeValueAsString(ApiResponse.fail(errorCode)));
    }
}
