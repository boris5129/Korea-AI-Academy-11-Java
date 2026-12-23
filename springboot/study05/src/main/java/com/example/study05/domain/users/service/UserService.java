package com.example.study05.domain.users.service;

import com.example.study05.domain.users.dto.CreateUserReq;
import com.example.study05.domain.users.dto.UserResponse;
import com.example.study05.domain.users.entity.User;
import com.example.study05.domain.users.mapper.UserMapper;
import com.example.study05.global.exception.BusinessException;
import com.example.study05.global.exception.ErrorCode;
import com.example.study05.global.response.PageResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserMapper userMapper;

    public Map<String, Object> register(CreateUserReq createUserReq) {
        User foundUser = userMapper.findByUsername(createUserReq.getUsername());
        if (foundUser != null) {
            throw new BusinessException(ErrorCode.USERNAME_DUPLICATE);
        }

        User user = createUserReq.toUser();
        System.out.println("insert 전 " + user.getUserId());
        userMapper.insert(user);//전에 중복확인이 들어가야한다.
        System.out.println("insert 후 " + user.getUserId());
        return Map.of("userId", user.getUserId(), "username", user.getUsername());
    }

    public PageResponse<UserResponse> getUsers(int page, int size) {
        int offset = (page - 1) * size;

        List<User> foundUsers = userMapper.findUsers(offset, size);
        int totalElements = userMapper.countUsers();
        List<UserResponse> content = foundUsers.stream().map(User::toUserResp).toList();

        return new PageResponse<>(content, page, size, totalElements);

    }
}
