package com.example.study07.global.util.jwt;

import lombok.*;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;

@Getter
@ConfigurationProperties(prefix = "jwt")
@Data
@RequiredArgsConstructor
public class JwtProperties {
    private final String secret;
    private final Duration accessExpiration;
    private final Duration refreshExpiration;
    private final Duration emailVerifiedExpiration;
    private final boolean cookieSecure;
}
