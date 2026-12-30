package com.example.study07.domain.service;

import com.example.study07.domain.Mapper.RefreshTokenMapper;
import com.example.study07.domain.Mapper.SignupMapper;
import com.example.study07.domain.Mapper.UserCredentialsMapper;
import com.example.study07.domain.dto.SignupRequest;
import com.example.study07.domain.dto.TokenPair;
import com.example.study07.domain.entity.RefreshToken;
import com.example.study07.domain.entity.User;
import com.example.study07.domain.entity.UserCredentials;
import com.example.study07.global.exception.BusinessException;
import com.example.study07.global.exception.ErrorCode;
import com.example.study07.global.util.jwt.JwtProvider;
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
public class SignupService {
    private final SignupMapper signupMapper;
    private final PasswordEncoder passwordEncoder;
    private final UserCredentialsMapper userCredentialsMapper;
    private final JwtProvider jwtProvider;
    private final RefreshTokenMapper refreshTokenMapper;

    @Transactional(rollbackFor = Exception.class)   //작업단위에서 하나라도 에러뜨면 롤백해라
    public void signup(SignupRequest signupRequest){
        User founderUser = signupMapper.findUserByNickname(signupRequest.getNickname());
        if(founderUser != null){
            throw new BusinessException(ErrorCode.NICKNAME_DUPLICATE);
        }
        User newUser = signupRequest.toUser();
        System.out.println(newUser);
        signupMapper.insert(newUser);
        UserCredentials userCredentials = signupRequest.toUserCredentials(newUser.getUserId(), passwordEncoder);
        userCredentialsMapper.insert(userCredentials);
        System.out.println(newUser);
        System.out.println(userCredentials);
    }

    @Transactional(rollbackFor = Exception.class)
    public TokenPair login(String nickname, String password){
        User foundUser = signupMapper.findUserByNickname(nickname);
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
