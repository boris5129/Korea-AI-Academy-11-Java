package com.example.study07.domain.service;

import com.example.study07.domain.Mapper.SignupMapper;
import com.example.study07.domain.Mapper.UserCredentialsMapper;
import com.example.study07.domain.dto.SignupRequest;
import com.example.study07.domain.entity.User;
import com.example.study07.domain.entity.UserCredentials;
import com.example.study07.global.exception.BusinessException;
import com.example.study07.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SignupService {
    private final SignupMapper signupMapper;
    private final PasswordEncoder passwordEncoder;
    private final UserCredentialsMapper userCredentialsMapper;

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
}
