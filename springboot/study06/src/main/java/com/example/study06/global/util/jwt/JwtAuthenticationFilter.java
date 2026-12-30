package com.example.study06.global.util.jwt;

import com.example.study06.global.exception.ErrorCode;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final JwtProvider jwtProvider;
    private static final String PREFIX = "Bearer ";
    @Override   //동일 요청에서 2번이상 필터 사용될때 1번만 하게 해주는거
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
//        String authorization = request.getHeader("Authorization");  // 아래랑 똑같은 결과이다
        String authorization = request.getHeader(HttpHeaders.AUTHORIZATION);    //authorization 꺼내짐
        if (authorization != null && authorization.startsWith(PREFIX)) {
            // Bearer qweqweqweqwesad(토큰)    (Bearer 띄우고 토큰이 들어옴)
            String accessToken = authorization.substring(PREFIX.length()); //bearer를 떼서 토큰 글자만 남게
            try {
                Claims claims = jwtProvider.parse(accessToken,"access");
                //parse jwt 토큰 열어보는것
                int userId = Integer.parseInt(claims.getSubject());
                //토큰에서 유저아이디 꺼내서 인트로 서브젝트는 스트링으로꺼낸다
                List<SimpleGrantedAuthority> authorities = List.of(new SimpleGrantedAuthority(claims.get("role").toString()));
                //get("role")은 오브젝트라 스트링으로

                //고정
                SecurityContext securityContext = SecurityContextHolder.createEmptyContext();
                securityContext.setAuthentication(UsernamePasswordAuthenticationToken.authenticated(userId,null,authorities));
                //매개변수 obj principal(id), credentials(pw), List(role 권한)
                //securityContext안에 Authentication을 set해주는데 UsernamePassword AuthenticationToken을 authenticated통해 주면 authentication 객체를 리턴
                SecurityContextHolder.setContext(securityContext);
                //SecurityContextHolder 클래스안에  setContext 안에다가 securityContext라는 정보객체를 넣는다.
            } catch (JwtException e){   //예외 터지면 유효하지않은토큰
                request.setAttribute("jwtError", ErrorCode.JWT_ERROR);  //set 한다
            }

        }//access(JWT) token 앞에는 항상 bearer 가 붙는다 이게 안되면 인증이 안된거다 permitAll을 제외한 나머지는 인증해야하는데 안되면
        filterChain.doFilter(request, response);
    }
}
