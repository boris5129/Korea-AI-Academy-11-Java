package com.example.study05.global.response;

import com.example.study05.global.exception.ErrorCode;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse<T> {

    private boolean success;
    private String code;
    private String message;
    private T a;

    public static <T> ApiResponse<T> ok(T b){        //T는 data의 타입을 따라간다 b
        return new ApiResponse<>(true, "SUCCESS", "요청 성공", b);   //데이터가 매개변수 b
    }       //

    public static <T> ApiResponse<T> ok(){
        return new ApiResponse<>(true, "SUCCESS", "요청 성공", null);
    }

    public static <T> ApiResponse<T> fail(ErrorCode errorCode){
        return new ApiResponse<>(false, errorCode.name(), errorCode.getMessage(), null);
    }

    public static <T> ApiResponse<T> fail(ErrorCode errorCode, T data){
        return new ApiResponse<>(false, errorCode.name(), errorCode.getMessage(), data);
    }
}
