package com.taskflow.exception;

public class SelfDeletionNotAllowedException extends RuntimeException {
    public SelfDeletionNotAllowedException(String message) {
        super(message);
    }
}
