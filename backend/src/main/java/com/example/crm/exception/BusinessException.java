package com.example.crm.exception;

/**
 * 業務ロジックエラー例外
 */
public class BusinessException extends RuntimeException {

    public BusinessException(String message) {
        super(message);
    }
}
