package com.example.study06.domain.user.service;

import com.example.study06.domain.mail.service.MailService;
import com.example.study06.domain.user.dto.SignupRequest;
import com.example.study06.domain.user.dto.TokenPair;
import com.example.study06.domain.user.entity.RefreshToken;
import com.example.study06.domain.user.entity.User;
import com.example.study06.domain.user.entity.UserCredentials;
import com.example.study06.domain.user.entity.UserRoles;
import com.example.study06.domain.user.mapper.RefreshTokenMapper;
import com.example.study06.domain.user.mapper.UserCredentialsMapper;
import com.example.study06.domain.user.mapper.UserMapper;
import com.example.study06.domain.user.mapper.UserRolesMapper;
import com.example.study06.global.exception.BusinessException;
import com.example.study06.global.exception.ErrorCode;
import com.example.study06.global.util.jwt.JwtProperties;
import com.example.study06.global.util.jwt.JwtProvider;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.HexFormat;


@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final UserMapper userMapper;
    private final UserCredentialsMapper userCredentialsMapper;
    private final RefreshTokenMapper refreshTokenMapper;
    private final UserRolesMapper userRolesMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtProvider jwtProvider;//얘가 컨포넌트라 빈(객체주입) 가능함
    private final MailService mailService;

    public void emailVerified(String token){
        try {
            Claims claims = jwtProvider.parse(token, "email_verified");
            int userId = Integer.parseInt(claims.getSubject());
            userMapper.updateEmailVerified(userId);

        } catch (JwtException e){
            throw new BusinessException(ErrorCode.JWT_ERROR);
        }

    }

    @Transactional(rollbackFor = Exception.class)   //작업단위에서 하나라도 에러뜨면 롤백해라
    public void signup(SignupRequest signupRequest){
        User founderUser = userMapper.findUserByNickname(signupRequest.getNickname());
        if(founderUser != null){
            throw new BusinessException(ErrorCode.NICKNAME_DUPLICATE);
        }
        User newUser = signupRequest.touser();
        userMapper.insert(newUser);     //auto때문에 이렇게해서 변수에 주소담아서 한다.
        UserCredentials userCredentials = signupRequest.toUserCredentials(newUser.getUserId(), passwordEncoder);
        userCredentialsMapper.insert(userCredentials);
        UserRoles userRoles = UserRoles
                .builder()
                .userId(newUser.getUserId())
                .roleId(2)      //admin이 2번 관리자가 1번 DB에 만든 아이디
                .build();
        userRolesMapper.insert(userRoles);

        mailService.sendSignupEmailVerified(newUser.getEmail(), newUser.getUserId());

    }
    @Transactional(rollbackFor = Exception.class)
    public TokenPair login(String nickname, String password){
        User foundUser = userMapper.findUserByNickname(nickname);
        if(foundUser == null){
            throw new BusinessException(ErrorCode.UNAUTHENTICATED);
        }
        //로그인 시도한 비밀번호 = 1234, DB 비밀번호 = 암회화된 sdfjlkasdkljaskl 이거랑 같은지 암호화를 푸는게 아님
        if(!passwordEncoder.matches(password, foundUser.getUserCredentials().getPasswordHash())){
            //matches true, false 같니? 하는거
            throw new BusinessException(ErrorCode.UNAUTHENTICATED);
        }
        if(!foundUser.isEmailVerified()){
            throw new BusinessException(ErrorCode.UNAUTHENTICATED_EMAIL);
        }
        return issueTokens(foundUser);
    }

    private TokenPair issueTokens(User user){
        String accessToken = jwtProvider.createAccessToken(user.getUserId(), user.getUserRoles().getFirst().getRole().getName());
        String refreshToken = jwtProvider.createRefreshToken(user.getUserId());

        RefreshToken newRefreshToken = RefreshToken.builder()
                .userId(user.getUserId())
                .tokenHash(sha256(refreshToken))
                .expiresAt(LocalDateTime.now().plus(jwtProvider.getJwtProperties().getRefreshExpiration()))
                .build();

        refreshTokenMapper.insert(newRefreshToken);

        return new TokenPair(accessToken, refreshToken);
    }

    private String sha256(String value){
        try {
            byte[] digest = MessageDigest.getInstance("SHA256")
                    .digest(value.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(digest);
        }catch (NoSuchAlgorithmException e){
            throw  new IllegalStateException(e);
        }
    }
}
